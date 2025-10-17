import { createClient } from '@/lib/supabase/client';
import { FeedingRecord } from '@/types/feeding';

export const feedingService = {
  async addFeedingRecord(data: Omit<FeedingRecord, 'id' | 'cost' | 'created_at'>) {
    const supabase = createClient();
    const { data: record, error } = await supabase
      .from('feeding_records')
      .insert(data)
      .select()
      .single();

    if (error) throw error;
    return record;
  },

  async getFeedingByAnimal(animalId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('feeding_records')
      .select('*')
      .eq('animal_id', animalId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async getFeedingByRoom(roomId: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('feeding_records')
      .select('*')
      .eq('room_id', roomId)
      .order('date', { ascending: false });

    if (error) throw error;
    return data;
  },

  async updateFeedStock(feedType: string, quantity: number) {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('feed_stock')
      .update({ quantity })
      .eq('feed_type', feedType)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async getLowStockAlerts() {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('feed_stock')
      .select('*')
      .lt('quantity', 'alert_threshold');

    if (error) throw error;
    return data;
  },
};
