import { createClient } from '@/lib/supabase/client';
import { MedicineRecord } from '@/types/medicine';

export const medicineService = {
  async addMedicineRecord(data: Omit<MedicineRecord, 'id' | 'cost' | 'created_at'>) {
    const supabase = createClient();
    const { data: record, error } = await supabase
      .from('medicine_records')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return record;
  },

  async getMedicineByAnimal(animalId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('medicine_records')
      .select('*')
      .eq('animal_id', animalId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getTotalMedicineCostByAnimal(animalId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('medicine_records')
      .select('cost')
      .eq('animal_id', animalId);

    if (error) throw error;
    
    const totalCost = data?.reduce((sum, record) => sum + Number(record.cost), 0) || 0;
    return totalCost;
  },

  async updateDrugStock(drugName: string, quantity: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('drug_stock')
      .update({ quantity })
      .eq('drug_name', drugName)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getLowDrugStockAlerts() {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('drug_stock')
      .select('*')
      .lte('quantity', 5); // Alert when quantity <= 5

    if (error) throw error;
    return data;
  },

  async getAllDrugStock() {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('drug_stock')
      .select('*')
      .order('drug_name');

    if (error) throw error;
    return data;
  },
};
