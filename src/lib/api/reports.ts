import { createClient } from '@/lib/supabase/client';

export const reportService = {
  // Slaughter Reports
  async addSlaughterReport(data: {
    animal_id: string;
    slaughter_weight: number;
    carcass_weight: number;
    date: string;
  }) {
    const supabase = createClient();
    
    // Add slaughter report
    const { data: report, error: reportError } = await supabase
      .from('slaughter_reports')
      .insert(data)
      .select()
      .single();

    if (reportError) throw reportError;

    // Update animal status to 'sold'
    const { error: updateError } = await supabase
      .from('animals')
      .update({ status: 'sold' })
      .eq('id', data.animal_id);

    if (updateError) throw updateError;

    return report;
  },

  async getSlaughterReports(filters?: { startDate?: string; endDate?: string }) {
    const supabase = createClient();
    let query = supabase
      .from('slaughter_reports')
      .select(`
        *,
        animals:animal_id(id, species, origin_calf_no, incoming_company)
      `)
      .order('date', { ascending: false });

    if (filters?.startDate) {
      query = query.gte('date', filters.startDate);
    }
    if (filters?.endDate) {
      query = query.lte('date', filters.endDate);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Death Reports
  async addDeathReport(data: {
    animal_id: string;
    weight_last: number;
    cause: string;
    date: string;
  }) {
    const supabase = createClient();
    
    // Add death report
    const { data: report, error: reportError } = await supabase
      .from('death_reports')
      .insert(data)
      .select()
      .single();

    if (reportError) throw reportError;

    // Update animal status to 'dead'
    const { error: updateError } = await supabase
      .from('animals')
      .update({ status: 'dead' })
      .eq('id', data.animal_id);

    if (updateError) throw updateError;

    return report;
  },

  async getDeathReports(filters?: { startDate?: string; endDate?: string }) {
    const supabase = createClient();
    let query = supabase
      .from('death_reports')
      .select(`
        *,
        animals:animal_id(id, species, origin_calf_no, age)
      `)
      .order('date', { ascending: false });

    if (filters?.startDate) {
      query = query.gte('date', filters.startDate);
    }
    if (filters?.endDate) {
      query = query.lte('date', filters.endDate);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  // Animal Summary Report
  async getAnimalSummary(animalId: string) {
    const supabase = createClient();
    
    // Get animal basic info
    const { data: animal, error: animalError } = await supabase
      .from('animals')
      .select('*')
      .eq('id', animalId)
      .single();

    if (animalError) throw animalError;

    // Get all weights
    const { data: weights, error: weightsError } = await supabase
      .from('animal_weights')
      .select('*')
      .eq('animal_id', animalId)
      .order('sequence_number');

    if (weightsError) throw weightsError;

    // Get feeding costs
    const { data: feeding, error: feedingError } = await supabase
      .from('feeding_records')
      .select('cost')
      .eq('animal_id', animalId);

    if (feedingError) throw feedingError;

    // Get medicine costs
    const { data: medicine, error: medicineError } = await supabase
      .from('medicine_records')
      .select('cost')
      .eq('animal_id', animalId);

    if (medicineError) throw medicineError;

    // Get vaccine costs
    const { data: vaccine, error: vaccineError } = await supabase
      .from('vaccine_records')
      .select('cost')
      .eq('animal_id', animalId);

    if (vaccineError) throw vaccineError;

    // Calculate totals
    const feedingCost = feeding?.reduce((sum, r) => sum + Number(r.cost), 0) || 0;
    const medicineCost = medicine?.reduce((sum, r) => sum + Number(r.cost), 0) || 0;
    const vaccineCost = vaccine?.reduce((sum, r) => sum + Number(r.cost), 0) || 0;
    const totalCost = Number(animal.calf_price) + feedingCost + medicineCost + vaccineCost;

    return {
      animal,
      weights,
      costs: {
        calfPrice: Number(animal.calf_price),
        feeding: feedingCost,
        medicine: medicineCost,
        vaccine: vaccineCost,
        total: totalCost,
      },
    };
  },

  // Inventory
  async getInventoryItems() {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('inventory_items')
      .select('*')
      .order('product_name');

    if (error) throw error;
    return data;
  },

  async getLowInventoryAlerts() {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('inventory_items')
      .select('*')
      .lt('quantity', 'alert_threshold');

    if (error) throw error;
    return data;
  },

  async updateInventoryItem(id: string, quantity: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('inventory_items')
      .update({ quantity })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
