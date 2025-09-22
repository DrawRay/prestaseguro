import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { routes } from './app/app.routes';
import { AuthService } from './app/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive
  ],
  template: `
    <!-- Header -->
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center" routerLink="/">
          <img src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg" 
               alt="CrediLima" width="40" height="40" class="rounded-circle me-2">
          <span class="fw-bold text-primary">CrediLima</span>
        </a>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">
                Inicio
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/nosotros" routerLinkActive="active">
                Nosotros
              </a>
            </li>
            <li class="nav-item" *ngIf="!isLoggedIn()">
              <a class="nav-link" routerLink="/ingreso" routerLinkActive="active">
                Ingreso
              </a>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
              <a class="nav-link" routerLink="/solicitudes" routerLinkActive="active">
                Solicitudes
              </a>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
              <a class="nav-link" routerLink="/clientes" routerLinkActive="active">
                Clientes
              </a>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
              <a class="nav-link" routerLink="/reporte" routerLinkActive="active">
                Reporte
              </a>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
              <span class="nav-link text-success">
                Bienvenido, {{ getUserName() }}
              </span>
            </li>
            <li class="nav-item" *ngIf="isLoggedIn()">
              <button class="btn btn-outline-danger btn-sm" (click)="logout()">
                Cerrar Sesión
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    
    <router-outlet></router-outlet>
    
    <!-- Footer -->
    <footer class="bg-dark text-white mt-5">
      <div class="container py-4">
        <div class="row">
          <div class="col-md-6">
            <h5 class="text-primary">CrediLima</h5>
            <p class="small text-muted">
              Microfinanciera comprometida con el desarrollo de pequeños empresarios.
            </p>
          </div>
          <div class="col-md-3">
            <h6>Enlaces</h6>
            <ul class="list-unstyled">
              <li><a href="#" class="text-muted small">Términos y Condiciones</a></li>
              <li><a href="#" class="text-muted small">Política de Privacidad</a></li>
              <li><a href="#" class="text-muted small">Contacto</a></li>
            </ul>
          </div>
          <div class="col-md-3">
            <h6>Contacto</h6>
            <p class="small text-muted mb-1">📞 (01) 234-5678</p>
            <p class="small text-muted mb-1">📧 info&#64;credilima.com</p>
            <p class="small text-muted">📍 Lima, Perú</p>
          </div>
        </div>
        <hr class="my-3">
        <div class="text-center">
          <small class="text-muted">
            © 2024 CrediLima. Todos los derechos reservados.
          </small>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .navbar-brand {
      font-size: 1.5rem;
    }
    
    .nav-link {
      font-weight: 500;
      color: #6c757d !important;
      transition: color 0.3s ease;
    }
    
    .nav-link:hover {
      color: #007bff !important;
    }
    
    .nav-link.active {
      color: #007bff !important;
      font-weight: 600;
    }
    
    .text-primary {
      color: #007bff !important;
    }
    
    footer {
      margin-top: auto;
    }
    
    footer a {
      text-decoration: none;
      transition: color 0.3s ease;
    }
    
    footer a:hover {
      color: #007bff !important;
    }
  `]
})
export class App {
  constructor(private authService: AuthService, private router: Router) {}

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  getUserName(): string {
    return this.authService.getUserName();
  }

  logout(): void {
    this.authService.logout();
    // Redirigir al inicio después de cerrar sesión
    this.router.navigate(['/']);
  }
}

bootstrapApplication(App, {
  providers: [
    provideRouter(routes),
    provideAnimationsAsync()
  ]
});