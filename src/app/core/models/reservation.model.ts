import { Ticket } from "./ticket.model";

export interface Reservation {
  id: number;
  date: Date;
  utilisateurId: number;
  eventId: number;
  ticketId: number;
  statut: ReservationStatus;
  event?: Event;  
  ticket?: Ticket; 
}

export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED'
}