import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService } from '../../../core/services/event.service';
import { Event, EventFilter } from '../../../core/models/event.model';
import { EventCardComponent } from '../../../shared/components/event-card/event-card.component';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, FormsModule, EventCardComponent, LoadingComponent, SharedModule],
  templateUrl: './event-list.component.html',
  styleUrls: ['./event-list.component.css']
})
export class EventListComponent implements OnInit {
  events: Event[] = [];
  filteredEvents: Event[] = [];
  loading = true;
  searchText = '';
  selectedLieu = '';
  lieux: string[] = [];

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.loading = true;
    this.eventService.getEvents().subscribe({
      next: (events) => {
        this.events = events;
        this.filteredEvents = events;
        this.lieux = [...new Set(events.map(e => e.lieu))];
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des événements:', error);
        this.loading = false;
      }
    });
  }

  filterEvents(): void {
    this.filteredEvents = this.events.filter(event => {
      const matchSearch = !this.searchText || 
        event.titre.toLowerCase().includes(this.searchText.toLowerCase()) ||
        event.description.toLowerCase().includes(this.searchText.toLowerCase());
      
      const matchLieu = !this.selectedLieu || event.lieu === this.selectedLieu;

      return matchSearch && matchLieu;
    });
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedLieu = '';
    this.filteredEvents = this.events;
  }
}