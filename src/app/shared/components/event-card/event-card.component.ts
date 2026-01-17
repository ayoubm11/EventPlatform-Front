import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Event } from '../../../core/models/event.model';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './event-card.component.html',
  styleUrls: ['./event-card.component.css']
})
export class EventCardComponent {
  @Input() event!: Event;
  @Input() showActions = false;
  @Output() onEdit = new EventEmitter<Event>();
  @Output() onDelete = new EventEmitter<Event>();

  editEvent(): void {
    this.onEdit.emit(this.event);
  }

  deleteEvent(): void {
    this.onDelete.emit(this.event);
  }

  getImageUrl(): string {
    return this.event.imageUrl || 'https://via.placeholder.com/400x200?text=Event';
  }
}