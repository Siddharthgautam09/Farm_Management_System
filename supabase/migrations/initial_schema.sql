-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create ENUM types
CREATE TYPE animal_species AS ENUM ('beef', 'camel', 'sheep', 'goat');
CREATE TYPE animal_stage AS ENUM ('receiving', 'weaning', 'fattening', 'finishing');
CREATE TYPE animal_status AS ENUM ('active', 'sold', 'dead');
CREATE TYPE feed_type AS ENUM ('mcr', 'concentrate', 'alfa_alfa', 'hey', 'premix');
CREATE TYPE drug_type AS ENUM ('ml', 'tablet', 'gram', 'injection');

-- Animals table
CREATE TABLE animals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    species animal_species NOT NULL,
    incoming_company TEXT NOT NULL,
    entry_date DATE NOT NULL,
    origin_calf_no TEXT NOT NULL,
    weight_entry FLOAT NOT NULL,
    age INTEGER NOT NULL,
    calf_price NUMERIC(10, 2) NOT NULL,
    current_stage animal_stage NOT NULL DEFAULT 'receiving',
    room_no INTEGER,
    status animal_status NOT NULL DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rooms table
CREATE TABLE rooms (
    id SERIAL PRIMARY KEY,
    stage animal_stage NOT NULL,
    name TEXT NOT NULL,
    capacity INTEGER NOT NULL,
    current_occupancy INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Animal weights table
CREATE TABLE animal_weights (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    animal_id UUID NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
    stage animal_stage NOT NULL,
    weight FLOAT NOT NULL,
    measurement_date DATE NOT NULL,
    sequence_number INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feeding records table
CREATE TABLE feeding_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    animal_id UUID REFERENCES animals(id) ON DELETE CASCADE,
    room_id INTEGER REFERENCES rooms(id),
    stage animal_stage NOT NULL,
    feed_type feed_type NOT NULL,
    company TEXT NOT NULL,
    quantity FLOAT NOT NULL,
    daily_use FLOAT NOT NULL,
    price_per_unit NUMERIC(10, 2) NOT NULL,
    cost NUMERIC(10, 2) GENERATED ALWAYS AS (daily_use * price_per_unit) STORED,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feed stock table
CREATE TABLE feed_stock (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    feed_type feed_type NOT NULL,
    company TEXT NOT NULL,
    quantity FLOAT NOT NULL,
    unit TEXT NOT NULL,
    price_per_unit NUMERIC(10, 2) NOT NULL,
    alert_threshold FLOAT NOT NULL,
    protein_percentage INTEGER,
    date_of_purchase DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Medicine records table
CREATE TABLE medicine_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    animal_id UUID NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
    drug_name TEXT NOT NULL,
    company TEXT NOT NULL,
    drug_type drug_type NOT NULL,
    dose FLOAT NOT NULL,
    volume FLOAT NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    treatment_days INTEGER NOT NULL,
    illness TEXT,
    cost NUMERIC(10, 2) GENERATED ALWAYS AS ((dose * treatment_days * total_price) / volume) STORED,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Drug stock table
CREATE TABLE drug_stock (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    drug_name TEXT NOT NULL,
    company TEXT NOT NULL,
    drug_type drug_type NOT NULL,
    quantity FLOAT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    volume FLOAT NOT NULL,
    alert_threshold FLOAT NOT NULL DEFAULT 5,
    date_of_purchase DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vaccine records table
CREATE TABLE vaccine_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    animal_id UUID NOT NULL REFERENCES animals(id) ON DELETE CASCADE,
    vaccine_name TEXT NOT NULL,
    volume FLOAT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    dose FLOAT NOT NULL,
    first_dose_date DATE NOT NULL,
    second_dose_date DATE,
    second_dose_interval_days INTEGER NOT NULL,
    cost NUMERIC(10, 2) GENERATED ALWAYS AS ((dose * price) / volume) STORED,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vaccine stock table
CREATE TABLE vaccine_stock (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vaccine_name TEXT NOT NULL,
    volume FLOAT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    date_of_purchase DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Slaughter reports table
CREATE TABLE slaughter_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    animal_id UUID NOT NULL REFERENCES animals(id),
    slaughter_weight FLOAT NOT NULL,
    carcass_weight FLOAT NOT NULL,
    carcass_ratio FLOAT GENERATED ALWAYS AS ((carcass_weight / slaughter_weight) * 100) STORED,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Death reports table
CREATE TABLE death_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    animal_id UUID NOT NULL REFERENCES animals(id),
    weight_last FLOAT NOT NULL,
    cause TEXT NOT NULL,
    date DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inventory items table
CREATE TABLE inventory_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_name TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    alert_threshold INTEGER NOT NULL,
    date_of_purchase DATE NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_animals_status ON animals(status);
CREATE INDEX idx_animals_stage ON animals(current_stage);
CREATE INDEX idx_animals_room ON animals(room_no);
CREATE INDEX idx_feeding_animal ON feeding_records(animal_id);
CREATE INDEX idx_feeding_room ON feeding_records(room_id);
CREATE INDEX idx_medicine_animal ON medicine_records(animal_id);
CREATE INDEX idx_vaccine_animal ON vaccine_records(animal_id);
CREATE INDEX idx_weights_animal ON animal_weights(animal_id);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for animals table
CREATE TRIGGER update_animals_updated_at
    BEFORE UPDATE ON animals
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to update room occupancy
CREATE OR REPLACE FUNCTION update_room_occupancy()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        UPDATE rooms
        SET current_occupancy = (
            SELECT COUNT(*)
            FROM animals
            WHERE room_no = NEW.room_no AND status = 'active'
        )
        WHERE id = NEW.room_no;
    END IF;
    
    IF TG_OP = 'DELETE' OR TG_OP = 'UPDATE' THEN
        UPDATE rooms
        SET current_occupancy = (
            SELECT COUNT(*)
            FROM animals
            WHERE room_no = OLD.room_no AND status = 'active'
        )
        WHERE id = OLD.room_no;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for room occupancy
CREATE TRIGGER update_room_occupancy_trigger
    AFTER INSERT OR UPDATE OR DELETE ON animals
    FOR EACH ROW
    EXECUTE FUNCTION update_room_occupancy();
