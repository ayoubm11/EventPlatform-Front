import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';
import { Event } from '../../../core/models/event.model';
import { Ticket } from '../../../core/models/ticket.model';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule, LoadingComponent, SharedModule],
  templateUrl: './event-details.component.html',
  styleUrls: ['./event-details.component.css']
})
export class EventDetailsComponent implements OnInit {
  event: Event | null = null;
  tickets: Ticket[] = [];
  loading = true;
  reserving = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService,
    private ticketService: TicketService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const eventId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEventDetails(eventId);
  }

  loadEventDetails(eventId: number): void {
    this.loading = true;
    
    this.eventService.getEventById(eventId).subscribe({
      next: (event) => {
        this.event = event;
        this.loadTickets(eventId);
      },
      error: (error) => {
        console.error('Erreur lors du chargement de l\'événement:', error);
        this.loading = false;
      }
    });
  }

  loadTickets(eventId: number): void {
    this.ticketService.getTicketsByEvent(eventId).subscribe({
      next: (tickets) => {
        this.tickets = tickets.filter(t => t.statut === 'AVAILABLE');
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des billets:', error);
        this.loading = false;
      }
    });
  }

  reserveTicket(ticket: Ticket): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/auth/login'], { 
        queryParams: { returnUrl: this.router.url } 
      });
      return;
    }

    this.reserving = true;
    
    this.ticketService.reserveTicket(ticket.id).subscribe({
      next: () => {
        alert('Billet réservé avec succès!');
        this.router.navigate(['/client/reservations']);
      },
      error: (error) => {
        alert('Erreur lors de la réservation: ' + error.message);
        this.reserving = false;
      }
    });
  }

  getImageUrl(): string {
    return this.event?.imageUrl || 'https://via.placeholder.com/1200x400?text=Event';
  }
}