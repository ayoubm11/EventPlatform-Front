export interface Event {
  id: number;
  titre: string;
  description: string;
  date: Date;
  lieu: string;
  capacite: number;
  prix: number;
  categorieId?: number;
  organisateurId: number;
  imageUrl?: string;
  statut?: EventStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export enum EventStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED'
}

export interface EventFilter {
  date?: Date;
  categorieId?: number;
  lieu?: string;
  search?: string;
}