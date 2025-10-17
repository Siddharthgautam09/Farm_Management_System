export interface VaccineRecord {
  id: string;
  animal_id: string;
  vaccine_name: string;
  volume: number;
  price: number;
  dose: number;
  first_dose_date: Date;
  second_dose_date?: Date;
  second_dose_interval_days: number;
  cost: number;
  created_at: Date;
}

export interface VaccineStock {
  id: string;
  vaccine_name: string;
  volume: number;
  price: number;
  date_of_purchase: Date;
}
