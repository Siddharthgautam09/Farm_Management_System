export type AnimalSpecies = 'beef' | 'camel' | 'sheep' | 'goat';
export type AnimalStage = 'receiving' | 'weaning' | 'fattening' | 'finishing';
export type AnimalStatus = 'active' | 'sold' | 'dead';

export interface Animal {
  id: string;
  species: AnimalSpecies;
  incoming_company: string;
  entry_date: Date;
  origin_calf_no: string;
  weight_entry: number;
  age: number;
  calf_price: number;
  current_stage: AnimalStage;
  room_no: number;
  status: AnimalStatus;
  created_at: Date;
  updated_at: Date;
}

export interface AnimalWeight {
  id: string;
  animal_id: string;
  stage: AnimalStage;
  weight: number;
  measurement_date: Date;
  sequence_number: number;
}
