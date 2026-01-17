import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'events',
    pathMatch: 'full'
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'events',
    loadComponent: () => import('./features/client/event-list/event-list.component').then(m => m.EventListComponent)
  },
  {
    path: 'events/:id',
    loadComponent: () => import('./features/client/event-details/event-details.component').then(m => m.EventDetailsComponent)
  },
  {
    path: 'client/reservations',
    loadComponent: () => import('./features/client/reservations/reservations.component').then(m => m.ReservationsComponent),
    canActivate: [authGuard, roleGuard],
    data: { roles: ['CLIENT'] }
  },
  {
    path: '**',
    redirectTo: 'events'
  }
];