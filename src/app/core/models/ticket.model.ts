export interface Ticket {
  id: number;
  type: string;
  prix: number;
  statut: TicketStatus;
  eventId: number;
  qrCode?: string;
  codeUnique?: string;
}

export enum TicketStatus {
  AVAILABLE = 'AVAILABLE',
  RESERVED = 'RESERVED',
  SOLD = 'SOLD',
  USED = 'USED'
}