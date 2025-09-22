import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SolicitudesService } from '../../services/solicitudes.service';
import { Solicitud } from '../../models/solicitud.model';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container-fluid px-4 py-4">
      <!-- Header Section -->
      <div class="header-section mb-4">
        <div class="d-flex justify-content-between align-items-start">
          <div>
            <h1 class="display-6 fw-bold text-dark mb-2">Clientes</h1>
            <p class="text-muted mb-0">Administra la información de tus clientes de forma fácil y segura.</p>
          </div>
          <button class="btn btn-danger btn-lg px-4 py-2">
            <i class="fas fa-plus me-2"></i>
            <a routerLink="/registro-cliente" class="text-white text-decoration-none">Agregar Cliente</a>
          </button>
        </div>
      </div>

      <!-- Search Section -->
      <div class="search-section mb-4">
        <form [formGroup]="searchForm">
          <div class="search-container">
            <i class="fas fa-search search-icon"></i>
            <input 
              type="text" 
              class="form-control search-input" 
              placeholder="Buscar por nombre o fecha de registro"
              formControlName="searchTerm"
              (input)="onSearch()">
          </div>
        </form>
      </div>

      <!-- Clients Table -->
      <div class="card border-0 shadow-sm">
        <div class="card-body p-0">
          <div *ngIf="filteredClientes.length === 0 && !searchForm.get('searchTerm')?.value" class="no-data text-center py-5">
            <i class="fas fa-users text-muted mb-3" style="font-size: 48px;"></i>
            <h3 class="text-muted">No hay clientes registrados</h3>
            <p class="text-muted">Los clientes registrados aparecerán aquí.</p>
          </div>

          <div *ngIf="filteredClientes.length === 0 && searchForm.get('searchTerm')?.value" class="no-data text-center py-5">
            <i class="fas fa-search text-muted mb-3" style="font-size: 48px;"></i>
            <h3 class="text-muted">No se encontraron resultados</h3>
            <p class="text-muted">Intenta con otros términos de búsqueda.</p>
          </div>

          <div *ngIf="filteredClientes.length > 0" class="table-responsive">
            <table class="table table-hover mb-0">
              <thead class="table-header">
                <tr>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-4 ps-4">NOMBRE</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-4">FECHA DE REGISTRO</th>
                  <th class="fw-semibold text-uppercase small text-muted border-0 py-4 pe-4"></th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let cliente of filteredClientes" class="table-row">
                  <td class="py-4 ps-4">
                    <span class="fw-semibold text-dark">{{ cliente.cliente.nombre }}</span>
                  </td>
                  <td class="py-4">
                    <span class="text-muted">{{ formatearFecha(cliente.creadoISO) }}</span>
                  </td>
                  <td class="py-4 pe-4 text-end">
                    <button class="btn btn-danger btn-sm px-3 py-2" (click)="verDetalles(cliente)">
                      Ver detalles
                      <i class="fas fa-arrow-right ms-2"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header-section h1 {
      color: #2c3e50;
      font-weight: 700;
      font-size: 2rem;
    }
    
    .btn-danger {
      background-color: #dc3545;
      border-color: #dc3545;
      border-radius: 8px;
      font-weight: 600;
    }
    
    .btn-danger:hover {
      background-color: #c82333;
      border-color: #bd2130;
    }
    
    .search-container {
      position: relative;
      max-width: 100%;
    }
    
    .search-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: #6c757d;
      z-index: 2;
    }
    
    .search-input {
      padding: 16px 16px 16px 48px;
      border: 1px solid #e9ecef;
      border-radius: 8px;
      font-size: 16px;
      background-color: #fff;
      box-shadow: none;
    }
    
    .search-input:focus {
      border-color: #80bdff;
      box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
      outline: 0;
    }
    
    .search-input::placeholder {
      color: #6c757d;
    }
    
    .card {
      border-radius: 12px;
      overflow: hidden;
    }
    
    .table-header {
      background-color: #f8f9fa;
    }
    
    .table-header th {
      font-size: 0.75rem;
      letter-spacing: 0.5px;
      font-weight: 600;
      color: #6c757d !important;
    }
    
    .table-row {
      border-bottom: 1px solid #f1f3f4;
    }
    
    .table-row:last-child {
      border-bottom: none;
    }
    
    .table-row:hover {
      background-color: rgba(0,0,0,.02);
    }
    
    .table td {
      vertical-align: middle;
      border: none;
    }
    
    .btn-danger.btn-sm {
      background-color: #dc3545;
      border-color: #dc3545;
      color: white;
      font-weight: 500;
      border-radius: 6px;
      padding: 8px 16px;
    }
    
    .btn-danger.btn-sm:hover {
      background-color: #c82333;
      border-color: #bd2130;
    }
    
    .no-data {
      color: #6c757d;
    }
    
    @media (max-width: 768px) {
      .header-section {
        text-align: center;
      }
      
      .header-section .d-flex {
        flex-direction: column;
        gap: 20px;
      }
      
      .header-section h1 {
        font-size: 1.75rem;
      }
      
      .btn-danger {
        width: 100%;
      }
      
      .table-responsive {
        font-size: 0.875rem;
      }
      
      .search-input {
        font-size: 16px; /* Prevent zoom on iOS */
      }
    }
  `]
})
export class ClientesComponent implements OnInit {
  clientes: Solicitud[] = [];
  filteredClientes: Solicitud[] = [];
  searchForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private solicitudesService: SolicitudesService
  ) {
    this.searchForm = this.fb.group({
      searchTerm: ['']
    });
  }

  ngOnInit(): void {
    // Verificar autenticación
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/ingreso']);
      return;
    }

    this.cargarClientes();
  }

  cargarClientes(): void {
    this.solicitudesService.getSolicitudes().subscribe(solicitudes => {
      this.clientes = solicitudes;
      this.filteredClientes = [...this.clientes];
    });
  }

  onSearch(): void {
    const searchTerm = this.searchForm.get('searchTerm')?.value?.toLowerCase() || '';
    
    if (!searchTerm) {
      this.filteredClientes = [...this.clientes];
      return;
    }

    this.filteredClientes = this.clientes.filter(cliente => {
      const nombre = cliente.cliente.nombre.toLowerCase();
      const fecha = this.formatearFecha(cliente.creadoISO).toLowerCase();
      
      return nombre.includes(searchTerm) || fecha.includes(searchTerm);
    });
  }

  formatearFecha(isoString: string): string {
    return new Date(isoString).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  verDetalles(cliente: Solicitud): void {
    this.router.navigate(['/cliente-detalle'], { 
      state: { cliente }
    });
  }
}