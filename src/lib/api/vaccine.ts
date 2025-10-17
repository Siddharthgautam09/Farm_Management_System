import { createClient } from '@/lib/supabase/client';
import { VaccineRecord } from '@/types/vaccine';

export const vaccineService = {
  async addVaccineRecord(data: Omit<VaccineRecord, 'id' | 'cost' | 'created_at'>) {
    const supabase = createClient();
    const { data: record, error } = await supabase
      .from('vaccine_records')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return record;
  },

  async getVaccineByAnimal(animalId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('vaccine_records')
      .select('*')
      .eq('animal_id', animalId)
      .order('first_dose_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getUpcomingVaccinations(daysAhead: number = 1) {
    const supabase = createClient();
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + daysAhead);

    const { data, error } = await supabase
      .from('vaccine_records')
      .select(`
        *,
        animals:animal_id(id, origin_calf_no, species)
      `)
      .gte('second_dose_date', today.toISOString().split('T')[0])
      .lte('second_dose_date', futureDate.toISOString().split('T')[0])
      .is('second_dose_date', null);

    if (error) throw error;
    return data;
  },

  async updateSecondDose(recordId: string, secondDoseDate: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('vaccine_records')
      .update({ second_dose_date: secondDoseDate })
      .eq('id', recordId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getTotalVaccineCostByAnimal(animalId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('vaccine_records')
      .select('cost')
      .eq('animal_id', animalId);

    if (error) throw error;
    
    const totalCost = data?.reduce((sum, record) => sum + Number(record.cost), 0) || 0;
    return totalCost;
  },
};
