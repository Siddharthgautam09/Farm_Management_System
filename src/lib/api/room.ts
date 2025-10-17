import { createClient } from '@/lib/supabase/client';

export const roomService = {
  async getAllRooms() {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('rooms')
      .select('*')
      .order('id');

    if (error) throw error;
    return data;
  },

  async getRoomsByStage(stage: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('rooms')
      .select(`
        *,
        animals:animals(*)
      `)
      .eq('stage', stage)
      .order('name');

    if (error) throw error;
    return data;
  },

  async getRoomDetails(roomId: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('rooms')
      .select(`
        *,
        animals:animals(*),
        feeding_records(*),
        medicine_records(*),
        vaccine_records(*)
      `)
      .eq('id', roomId)
      .single();

    if (error) throw error;
    return data;
  },

  async createRoom(stage: string, name: string, capacity: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('rooms')
      .insert({ stage, name, capacity })
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};
