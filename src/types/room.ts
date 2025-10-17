import type { Animal, AnimalStage } from './animal';
export interface Room {
  id: number;
  stage: AnimalStage;
  name: string;
  capacity: number;
  current_occupancy: number;
  created_at: Date;
}

export interface RoomWithAnimals extends Room {
  animals: Animal[];
}
