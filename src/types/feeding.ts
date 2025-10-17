
import type { AnimalStage } from './animal';

export type FeedType = 'mcr' | 'concentrate' | 'alfa_alfa' | 'hey' | 'premix';

export interface FeedingRecord {
  id: string;
  animal_id: string;
  room_id: number;
  stage: AnimalStage;
  feed_type: FeedType;
  company: string;
  quantity: number;
  daily_use: number;
  price_per_unit: number;
  cost: number;
  date: Date;
  created_at: Date;
}

export interface FeedStock {
  id: string;
  feed_type: FeedType;
  company: string;
  quantity: number;
  unit: string;
  price_per_unit: number;
  alert_threshold: number;
  date_of_purchase: Date;
  protein_percentage?: number;
}
