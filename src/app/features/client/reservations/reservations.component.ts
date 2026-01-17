import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Reservation } from '../../../core/models/reservation.model';
import { LoadingComponent } from '../../../shared/components/loading/loading.component';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-reservations',
  standalone: true,
  imports: [CommonModule, RouterModule, LoadingComponent, SharedModule],
  templateUrl: './reservations.component.html',
  styleUrls: ['./reservations.component.css']
})
export class ReservationsComponent implements OnInit {
  reservations: Reservation[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    this.http.get<Reservation[]>('http://localhost:8080/api/reservations/my-reservations')
      .subscribe({
        next: (reservations) => {
          this.reservations = reservations;
          this.loading = false;
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.loading = false;
        }
      });
  }

  cancelReservation(id: number): void {
    if (confirm('Voulez-vous vraiment annuler cette réservation ?')) {
      this.http.delete(`http://localhost:8080/api/reservations/${id}`)
        .subscribe({
          next: () => {
            this.loadReservations();
          },
          error: (error) => {
            alert('Erreur lors de l\'annulation');
          }
        });
    }
  }
}