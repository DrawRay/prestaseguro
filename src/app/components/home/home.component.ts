import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ClientesService } from '../../services/clientes.service';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  template: `
    <!-- Banner Carousel -->
    <div id="bannerCarousel" class="carousel slide" data-bs-ride="carousel" data-bs-interval="5000">
      <div class="carousel-indicators">
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="0" class="active"></button>
        <button type="button" data-bs-target="#bannerCarousel" data-bs-slide-to="1"></button>
      </div>
      
      <div class="carousel-inner">
        <div class="carousel-item active">
          <div class="banner-slide" style="background-image: url('src/assets/banner 1.webp')">
            <div class="banner-overlay">
              <div class="container">
                <div class="row align-items-center min-vh-50">
                  <div class="col-lg-6">
                    <h1 class="display-4 fw-bold text-white mb-4">
                      AHORRA Y GANA
                    </h1>
                    <p class="lead text-white mb-4">
                      Ahorra más por más tiempo y gana S/200,000 y muchos premios más
                    </p>
                    <button class="btn btn-warning btn-lg px-4 py-2">
                      Conoce más aquí
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="carousel-item">
          <div class="banner-slide" style="background-image: url('src/assets/banner 2.webp')">
            <div class="banner-overlay">
              <div class="container">
                <div class="row align-items-center min-vh-50">
                  <div class="col-lg-6">
                    <h1 class="display-4 fw-bold text-success mb-4">
                      Abre tu primera cuenta en minutos
                    </h1>
                    <p class="lead text-dark mb-4">
                      Y haz crecer tu dinero mientras ahorras
                    </p>
                    <button class="btn btn-warning btn-lg px-4 py-2">
                      Hazlo aquí
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button class="carousel-control-prev" type="button" data-bs-target="#bannerCarousel" data-bs-slide="prev">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#bannerCarousel" data-bs-slide="next">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>

    <!-- Buscar Cliente Section -->
    <div class="container my-5">
      <div class="row justify-content-center">
        <div class="col-lg-6 col-md-8">
          <div class="card shadow-lg border-0">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <h2 class="text-primary fw-bold">Buscar Cliente</h2>
                <p class="text-muted">Ingresa tu documento de identidad</p>
              </div>
              
          <form [formGroup]="searchForm" (ngSubmit)="buscarCliente()">
                <div class="mb-3">
                  <label class="form-label fw-semibold">Tipo de Documento</label>
                  <select class="form-select" formControlName="tipoDocumento" required>
                    <option value="DNI">DNI</option>
                    <option value="RUC">RUC</option>
                  </select>
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">Número de Documento</label>
                  <input 
                type="text"
                class="form-control"
                formControlName="numeroDocumento" 
                [placeholder]="getPlaceholder()"
                pattern="[0-9]*"
                maxlength="11"
                [class.is-invalid]="searchForm.get('numeroDocumento')?.invalid && searchForm.get('numeroDocumento')?.touched">
                  <div class="invalid-feedback" *ngIf="searchForm.get('numeroDocumento')?.hasError('required')">
                    El número de documento es requerido
                  </div>
                  <div class="invalid-feedback" *ngIf="searchForm.get('numeroDocumento')?.hasError('pattern')">
                    {{ getErrorMessage() }}
                  </div>
                </div>

                <div class="d-grid">
                  <button 
              type="submit" 
                    class="btn btn-primary btn-lg"
              [disabled]="searchForm.invalid || loading">
                    <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                    {{ loading ? 'Buscando...' : 'Continuar' }}
                  </button>
                </div>
          </form>

              <div *ngIf="errorMessage" class="alert alert-danger mt-3">
                {{ errorMessage }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .banner-slide {
      height: 60vh;
      background-size: cover;
      background-position: center;
      position: relative;
    }
    
    .banner-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
    }
    
    .min-vh-50 {
      min-height: 50vh;
    }
    
    .card {
      border-radius: 15px;
    }
    
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      border-radius: 25px;
    }
    
    .btn-primary:hover {
      background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
    }
    
    .btn-warning {
      background-color: #ffc107;
      border: none;
      border-radius: 25px;
      color: #000;
      font-weight: 600;
    }
    
    .form-control, .form-select {
      border-radius: 10px;
      border: 2px solid #e9ecef;
      padding: 12px 15px;
    }
    
    .form-control:focus, .form-select:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
    }
    
    .carousel-indicators button {
      width: 12px;
      height: 12px;
      border-radius: 50%;
    }
    
    .carousel-control-prev,
    .carousel-control-next {
      width: 5%;
    }
    
    @media (max-width: 768px) {
      .banner-slide {
        height: 50vh;
      }
      
      .display-4 {
        font-size: 2rem;
      }
    }
    
    .banner-image::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url('https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg') center/cover;
      opacity: 0.3;
      z-index: 1;
    }
    
    .banner-image h1,
    .banner-image p {
      position: relative;
      z-index: 2;
    }
  `]
})
export class HomeComponent {
  searchForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private clientesService: ClientesService,
    private router: Router
  ) {
    this.searchForm = this.fb.group({
      tipoDocumento: ['DNI', Validators.required],
      numeroDocumento: ['', [Validators.required]]
    });

    // Actualizar validadores cuando cambia el tipo de documento
    this.searchForm.get('tipoDocumento')?.valueChanges.subscribe(tipo => {
      this.updateValidators(tipo);
      this.errorMessage = '';
    });

    this.updateValidators('DNI');
  }

  private updateValidators(tipo: 'DNI' | 'RUC'): void {
    const numeroControl = this.searchForm.get('numeroDocumento');
    if (numeroControl) {
      if (tipo === 'DNI') {
        numeroControl.setValidators([
          Validators.required,
          Validators.pattern(/^\d{8}$/)
        ]);
      } else {
        numeroControl.setValidators([
          Validators.required,
          Validators.pattern(/^\d{11}$/)
        ]);
      }
      numeroControl.updateValueAndValidity();
    }
  }

  getPlaceholder(): string {
    const tipo = this.searchForm.get('tipoDocumento')?.value;
    return tipo === 'DNI' ? 'Ej: 45127845' : 'Ej: 20451278545';
  }

  getErrorMessage(): string {
    const tipo = this.searchForm.get('tipoDocumento')?.value;
    return tipo === 'DNI' 
      ? 'El DNI debe tener exactamente 8 dígitos' 
      : 'El RUC debe tener exactamente 11 dígitos';
  }

  buscarCliente(): void {
    if (this.searchForm.invalid) return;

    const { tipoDocumento, numeroDocumento } = this.searchForm.value;
    
    this.loading = true;
    this.errorMessage = '';

    this.clientesService.getByDocumento(numeroDocumento).subscribe({
      next: (cliente: Cliente | null) => {
        this.loading = false;
        if (cliente && cliente.tipo === tipoDocumento) {
          // Cliente encontrado, navegar al formulario
          this.router.navigate(['/solicitud'], { 
            state: { cliente }
          });
        } else {
          this.errorMessage = 'Cliente no encontrado. Verifique el tipo y número de documento.';
        }
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Error al buscar el cliente. Intente nuevamente.';
      }
    });
  }
}