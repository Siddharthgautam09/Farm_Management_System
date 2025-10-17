import { createClient } from '@/lib/supabase/client';
import { Animal } from '@/types/animal';

export const animalService = {
  async createAnimal(data: Omit<Animal, 'id' | 'created_at' | 'updated_at'>) {
    const supabase = createClient();
    const { data: animal, error } = await supabase
      .from('animals')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return animal;
  },

  async getAnimalById(id: string) {
    const supabase = createClient();
    const { data: animal, error } = await supabase
      .from('animals')
      .select(`
        *,
        animal_weights(*),
        feeding_records(*),
        medicine_records(*),
        vaccine_records(*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return animal;
  },

  async getAllAnimals(filters?: { status?: string; stage?: string }) {
    const supabase = createClient();
    let query = supabase.from('animals').select('*');

    if (filters?.status) {
      query = query.eq('status', filters.status);
    }
    if (filters?.stage) {
      query = query.eq('current_stage', filters.stage);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async updateAnimal(id: string, updates: Partial<Animal>) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('animals')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async addWeight(animalId: string, weight: number, stage: string, sequenceNumber: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('animal_weights')
      .insert({
        animal_id: animalId,
        stage,
        weight,
        sequence_number: sequenceNumber,
        measurement_date: new Date().toISOString().split('T')[0],
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
