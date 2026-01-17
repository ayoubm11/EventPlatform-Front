export interface Payment {
  id: number;
  montant: number;
  statut: PaymentStatus;
  date: Date;
  reservationId: number;
  methodePaiement?: string;
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED'
}