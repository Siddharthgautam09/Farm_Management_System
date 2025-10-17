export type DrugType = 'ml' | 'tablet' | 'gram' | 'injection';

export interface MedicineRecord {
  id: string;
  animal_id: string;
  drug_name: string;
  company: string;
  drug_type: DrugType;
  dose: number;
  volume: number;
  total_price: number;
  treatment_days: number;
  illness?: string;
  cost: number;
  date: Date;
  created_at: Date;
}

export interface DrugStock {
  id: string;
  drug_name: string;
  company: string;
  drug_type: DrugType;
  quantity: number;
  price: number;
  volume: number;
  alert_threshold: number;
  date_of_purchase: Date;
}
