import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { SolicitudesService } from '../../services/solicitudes.service';
import { Solicitud } from '../../models/solicitud.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-listado',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  template: `
    <div class="container mt-4">
      <div class="header-section mb-4">
        <h1 class="display-6 fw-bold text-dark mb-2">Solicitudes de Préstamo</h1>
        <p class="text-muted mb-4">Administra las solicitudes de préstamo de tus clientes.</p>
        
        <!-- Barra de búsqueda -->
        <div class="search-section mb-4">
          <form [formGroup]="searchForm">
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0">
                <mat-icon class="text-muted">search</mat-icon>
              </span>
              <input 
                type="text" 
                class="form-control border-start-0 ps-0" 
                placeholder="Buscar por nombre del cliente o estado"
                formControlName="searchTerm"
                (input)="onSearch()">
            </div>
          </form>
        </div>
      </div>

      <!-- Tabla de solicitudes -->
      <div class="card border-0 shadow-sm">
        <div class="card-body p-0">
          <div *ngIf="filteredSolicitudes.length === 0 && !searchForm.get('searchTerm')?.value" class="no-data text-center py-5">
            <mat-icon class="text-muted mb-3" style="font-size: 48px; width: 48px; height: 48px;">inbox</mat-icon>
            <h3 class="text-muted">No tienes solicitudes asignadas</h3>
            <p class="text-muted">Las solicitudes asignadas a ti aparecerán aquí.</p>
          </div>

          <div *ngIf="filteredSolicitudes.length === 0 && searchForm.get('searchTerm')?.value" class="no-data text-center py-5">
            <mat-icon class="text-muted mb-3" style="font-size: 48px; width: 48px; height: 48px;">search_off</mat-icon>
            <h3 class="text-muted">No se encontraron resultados</h3>
            <p class="text-muted">Intenta con otros términos de búsqueda.</p>
          </div>

          <div *ngIf="filteredSolicitudes.length > 0" class="table-responsive">
            <table class="table table-hover mb-0">
              <thead class="table-light">
                <tr>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Cód. Solicitud</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Fecha de Registro</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Nombre del Cliente</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Importe</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Plazo</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Estado</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-3">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let solicitud of filteredSolicitudes; let i = index" class="border-bottom">
                  <td class="py-3">
                    <span class="fw-semibold">{{ generateSolicitudCode(i) }}</span>
                  </td>
                  <td class="py-3">
                    <span class="text-muted">{{ formatearFecha(solicitud.creadoISO) }}</span>
                  </td>
                  <td class="py-3">
                    <div>
                      <span class="fw-semibold">{{ solicitud.cliente.nombre }}</span>
                      <br>
                      <small class="text-muted">{{ solicitud.cliente.tipo }}: {{ solicitud.cliente.documento }}</small>
                    </div>
                  </td>
                  <td class="py-3">
                    <span class="fw-semibold">S/ {{ solicitud.monto | number:'1.0-0' }}</span>
                  </td>
                  <td class="py-3">
                    <span>{{ solicitud.plazoMeses }} meses</span>
                  </td>
                  <td class="py-3">
                    <span [class]="getEstadoClass(i)" class="badge rounded-pill px-3 py-2">
                      {{ getEstadoText(i) }}
                    </span>
                  </td>
                  <td class="py-3">
                    <button 
                      class="btn btn-outline-primary btn-sm me-2" 
                      (click)="reenviarWhatsApp(solicitud)"
                      matTooltip="Reenviar por WhatsApp">
                      <mat-icon style="font-size: 16px;">send</mat-icon>
                    </button>
                    <button 
                      class="btn btn-outline-secondary btn-sm" 
                      matTooltip="Ver detalles">
                      <mat-icon style="font-size: 16px;">visibility</mat-icon>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Acciones inferiores -->
      <div class="actions-section mt-4 d-flex justify-content-between align-items-center">
        <button class="btn btn-outline-secondary" (click)="volver()">
          <mat-icon class="me-1">home</mat-icon>
          Volver al Inicio
        </button>
        <button 
          class="btn btn-outline-danger" 
          (click)="limpiarSolicitudes()" 
          [disabled]="solicitudes.length === 0">
          <mat-icon class="me-1">delete</mat-icon>
          Limpiar Todas
        </button>
      </div>
    </div>
  `,
  styles: [`
    .header-section h1 {
      color: #2c3e50;
      font-weight: 700;
    }
    
    .search-section .input-group-text {
      background-color: #f8f9fa;
      border-right: none;
    }
    
    .search-section .form-control {
      border-left: none;
      box-shadow: none;
    }
    
    .search-section .form-control:focus {
      border-color: #dee2e6;
      box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
    }
    
    .table th {
      background-color: #f8f9fa;
      font-size: 0.75rem;
      letter-spacing: 0.5px;
      padding: 1rem 0.75rem;
    }
    
    .table td {
      padding: 1rem 0.75rem;
      vertical-align: middle;
    }
    
    .table-hover tbody tr:hover {
      background-color: rgba(0,0,0,.02);
    }
    
    .badge.bg-warning {
      background-color: #fff3cd !important;
      color: #856404 !important;
      border: 1px solid #ffeaa7;
    }
    
    .badge.bg-success {
      background-color: #d1edff !important;
      color: #0c5460 !important;
      border: 1px solid #bee5eb;
    }
    
    .badge.bg-danger {
      background-color: #f8d7da !important;
      color: #721c24 !important;
      border: 1px solid #f5c6cb;
    }
    
    .no-data {
      color: #6c757d;
    }
    
    .btn-outline-primary {
      border-color: #007bff;
      color: #007bff;
    }
    
    .btn-outline-primary:hover {
      background-color: #007bff;
      color: white;
    }
    
    .btn-outline-secondary {
      border-color: #6c757d;
      color: #6c757d;
    }
    
    .btn-outline-secondary:hover {
      background-color: #6c757d;
      color: white;
    }
    
    .actions-section {
      border-top: 1px solid #dee2e6;
      padding-top: 1rem;
    }
    
    @media (max-width: 768px) {
      .actions-section {
        flex-direction: column;
        gap: 10px;
      }
      
      .actions-section button {
        width: 100%;
      }
      
      .table-responsive {
        font-size: 0.875rem;
      }
    }
  `]
})
export class ListadoComponent implements OnInit, OnDestroy {
  solicitudes: Solicitud[] = [];
  filteredSolicitudes: Solicitud[] = [];
  searchForm: FormGroup;
  private authSubscription?: Subscription;

  // Estados simulados para las solicitudes
  private estados = ['Pendiente', 'Aprobado', 'Desaprobado'];
  private estadosClasses = ['bg-warning', 'bg-success', 'bg-danger'];

  constructor(
    private solicitudesService: SolicitudesService,
    private router: Router,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.searchForm = this.fb.group({
      searchTerm: ['']
    });
  }

  ngOnInit(): void {
    // Suscribirse a cambios en el estado de autenticación
    this.authSubscription = this.authService.currentUser$.subscribe(user => {
      if (!user) {
        // Si no hay usuario logueado, redirigir al login
        this.router.navigate(['/ingreso']);
      } else {
        // Si hay usuario logueado, cargar sus solicitudes
        this.cargarSolicitudes();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  cargarSolicitudes(): void {
    this.solicitudesService.getSolicitudes().subscribe(solicitudes => {
      this.solicitudes = solicitudes.reverse(); // Mostrar las más recientes primero
      this.filteredSolicitudes = [...this.solicitudes];
    });
  }

  onSearch(): void {
    const searchTerm = this.searchForm.get('searchTerm')?.value?.toLowerCase() || '';
    
    if (!searchTerm) {
      this.filteredSolicitudes = [...this.solicitudes];
      return;
    }

    this.filteredSolicitudes = this.solicitudes.filter(solicitud => {
      const nombreCliente = solicitud.cliente.nombre.toLowerCase();
      const estadoIndex = this.solicitudes.indexOf(solicitud) % this.estados.length;
      const estado = this.estados[estadoIndex].toLowerCase();
      
      return nombreCliente.includes(searchTerm) || estado.includes(searchTerm);
    });
  }

  generateSolicitudCode(index: number): string {
    return `PS-${String(index + 1).padStart(3, '0')}`;
  }

  getEstadoText(index: number): string {
    const solicitud = this.filteredSolicitudes[index];
    // Si la solicitud tiene un estado personalizado, usarlo; sino usar el estado simulado
    return solicitud.estado || this.estados[index % this.estados.length];
  }

  getEstadoClass(index: number): string {
    const solicitud = this.filteredSolicitudes[index];
    if (solicitud.estado) {
      // Mapear estados personalizados a clases CSS
      switch (solicitud.estado) {
        case 'Pendiente': return 'bg-warning';
        case 'Aprobado': return 'bg-success';
        case 'Rechazado': return 'bg-danger';
        default: return 'bg-warning';
      }
    }
    return this.estadosClasses[index % this.estadosClasses.length];
  }

  formatearFecha(isoString: string): string {
    return new Date(isoString).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  reenviarWhatsApp(solicitud: Solicitud): void {
    this.solicitudesService.enviarPorWhatsApp(solicitud);
  }

  limpiarSolicitudes(): void {
    if (confirm('¿Está seguro de que desea eliminar todas sus solicitudes?')) {
      // Solo eliminar las solicitudes del usuario actual
      const todasLasSolicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
      const currentUser = this.authService.getCurrentUser();
      
      if (currentUser) {
        const solicitudesOtrosAsesores = todasLasSolicitudes.filter(
          (s: Solicitud) => s.asesor.nombre !== currentUser.nombre
        );
        localStorage.setItem('solicitudes', JSON.stringify(solicitudesOtrosAsesores));
        this.solicitudes = [];
        this.filteredSolicitudes = [];
      }
    }
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}