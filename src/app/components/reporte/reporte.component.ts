import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-lg-10">
          <div class="card shadow">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <h1 class="text-info">Centro de Reportes</h1>
                <p class="text-muted">Análisis y estadísticas - {{ getUserName() }}</p>
              </div>
              
              <div class="row mb-4">
                <div class="col-md-4 text-center mb-3">
                  <div class="card border-info h-100">
                    <div class="card-body">
                      <i class="fas fa-chart-pie fa-3x text-info mb-3"></i>
                      <h5>Ventas del Mes</h5>
                      <h2 class="text-info">S/ 485K</h2>
                      <p class="small text-success">+12% vs mes anterior</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 text-center mb-3">
                  <div class="card border-success h-100">
                    <div class="card-body">
                      <i class="fas fa-trophy fa-3x text-success mb-3"></i>
                      <h5>Meta Cumplida</h5>
                      <h2 class="text-success">87%</h2>
                      <p class="small text-muted">Objetivo: S/ 550K</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 text-center mb-3">
                  <div class="card border-warning h-100">
                    <div class="card-body">
                      <i class="fas fa-star fa-3x text-warning mb-3"></i>
                      <h5>Calificación</h5>
                      <h2 class="text-warning">4.8</h2>
                      <p class="small text-muted">Satisfacción del cliente</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="row mb-4">
                <div class="col-md-6">
                  <h4 class="text-info mb-3">Reportes Disponibles</h4>
                  <div class="list-group">
                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                      <div>
                        <i class="fas fa-chart-line me-2 text-primary"></i>
                        <strong>Reporte de Ventas Mensual</strong>
                        <br>
                        <small class="text-muted">Análisis detallado de ventas por período</small>
                      </div>
                      <span class="badge bg-primary rounded-pill">PDF</span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                      <div>
                        <i class="fas fa-users me-2 text-success"></i>
                        <strong>Reporte de Clientes</strong>
                        <br>
                        <small class="text-muted">Base de datos completa de clientes</small>
                      </div>
                      <span class="badge bg-success rounded-pill">Excel</span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                      <div>
                        <i class="fas fa-money-bill-wave me-2 text-warning"></i>
                        <strong>Reporte de Cobranzas</strong>
                        <br>
                        <small class="text-muted">Estado de pagos y morosidad</small>
                      </div>
                      <span class="badge bg-warning rounded-pill">PDF</span>
                    </a>
                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                      <div>
                        <i class="fas fa-chart-bar me-2 text-info"></i>
                        <strong>Dashboard Ejecutivo</strong>
                        <br>
                        <small class="text-muted">Resumen ejecutivo con KPIs</small>
                      </div>
                      <span class="badge bg-info rounded-pill">PDF</span>
                    </a>
                  </div>
                </div>
                <div class="col-md-6">
                  <h4 class="text-info mb-3">Estadísticas Rápidas</h4>
                  <div class="row">
                    <div class="col-6 mb-3">
                      <div class="card bg-light">
                        <div class="card-body text-center">
                          <h3 class="text-primary">156</h3>
                          <small>Solicitudes Procesadas</small>
                        </div>
                      </div>
                    </div>
                    <div class="col-6 mb-3">
                      <div class="card bg-light">
                        <div class="card-body text-center">
                          <h3 class="text-success">92%</h3>
                          <small>Tasa de Aprobación</small>
                        </div>
                      </div>
                    </div>
                    <div class="col-6 mb-3">
                      <div class="card bg-light">
                        <div class="card-body text-center">
                          <h3 class="text-warning">S/ 18K</h3>
                          <small>Ticket Promedio</small>
                        </div>
                      </div>
                    </div>
                    <div class="col-6 mb-3">
                      <div class="card bg-light">
                        <div class="card-body text-center">
                          <h3 class="text-info">14</h3>
                          <small>Días Promedio</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div class="mt-3">
                    <h5 class="text-info">Filtros Rápidos</h5>
                    <div class="btn-group-vertical d-grid gap-2">
                      <button class="btn btn-outline-primary btn-sm">
                        <i class="fas fa-calendar-day me-1"></i>
                        Hoy
                      </button>
                      <button class="btn btn-outline-primary btn-sm">
                        <i class="fas fa-calendar-week me-1"></i>
                        Esta Semana
                      </button>
                      <button class="btn btn-outline-primary btn-sm">
                        <i class="fas fa-calendar-alt me-1"></i>
                        Este Mes
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div class="text-center mt-4">
                <button class="btn btn-outline-secondary me-2" (click)="volver()">
                  <i class="fas fa-arrow-left me-1"></i>
                  Volver al Inicio
                </button>
                <button class="btn btn-info me-2">
                  <i class="fas fa-download me-1"></i>
                  Descargar Todo
                </button>
                <button class="btn btn-primary">
                  <i class="fas fa-envelope me-1"></i>
                  Enviar por Email
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: none;
      border-radius: 15px;
    }
    
    .fas {
      color: inherit;
    }
    
    .border-info {
      border-color: #17a2b8 !important;
    }
    
    .border-success {
      border-color: #28a745 !important;
    }
    
    .border-warning {
      border-color: #ffc107 !important;
    }
    
    .list-group-item-action:hover {
      background-color: #f8f9fa;
    }
    
    .bg-light {
      background-color: #f8f9fa !important;
    }
    
    .btn-group-vertical .btn {
      border-radius: 0.375rem !important;
    }
  `]
})
export class ReporteComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  getUserName(): string {
    return this.authService.getUserName();
  }

  volver(): void {
    this.router.navigate(['/']);
  }
}