import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { SolicitudesService } from '../../services/solicitudes.service';
import { Solicitud } from '../../models/solicitud.model';

@Component({
  selector: 'app-cliente-detalle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatSnackBarModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-10 col-md-12">
          <div class="form-card" *ngIf="cliente">
            <!-- Header -->
            <div class="text-center mb-4">
              <h1 class="form-title">Información del Cliente</h1>
              <p class="form-subtitle">Detalles completos del cliente y sus negocios.</p>
            </div>

            <!-- Información Personal -->
            <div class="info-section">
              <h2 class="section-title">Información Personal</h2>
              
              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Nombre</label>
                    <div class="info-value">{{ getNombre() }}</div>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Apellido</label>
                    <div class="info-value">{{ getApellido() }}</div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">DNI</label>
                    <div class="info-value">{{ cliente.cliente.documento }}</div>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Teléfono</label>
                    <div class="info-value">{{ cliente.whatsapp }}</div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Correo Electrónico</label>
                    <div class="info-value">{{ getEmail() }}</div>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Dirección</label>
                    <div class="info-value">{{ cliente.direccion }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Información del Negocio -->
            <div class="info-section">
              <h2 class="section-title">Negocios del Cliente</h2>
              
              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">RUC</label>
                    <div class="info-value">{{ getRUC() }}</div>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Nombre del Negocio</label>
                    <div class="info-value">{{ getNombreNegocio() }}</div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Rubro</label>
                    <div class="info-value">{{ getRubro() }}</div>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Tiempo de Funcionamiento</label>
                    <div class="info-value">{{ getTiempoFuncionamiento() }}</div>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Dirección del Negocio</label>
                    <div class="info-value">{{ getDireccionNegocio() }}</div>
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <div class="info-field">
                    <label class="info-label">Teléfono del Negocio</label>
                    <div class="info-value">{{ getTelefonoNegocio() }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Información del Préstamo -->
            <div class="info-section">
              <h2 class="section-title">Información del Préstamo</h2>
              
              <div class="row">
                <div class="col-md-4 mb-3">
                  <div class="info-field">
                    <label class="info-label">Monto Solicitado</label>
                    <div class="info-value">S/ {{ cliente.monto | number:'1.0-0' }}</div>
                  </div>
                </div>
                <div class="col-md-4 mb-3">
                  <div class="info-field">
                    <label class="info-label">Plazo</label>
                    <div class="info-value">{{ cliente.plazoMeses }} meses</div>
                  </div>
                </div>
                <div class="col-md-4 mb-3">
                  <div class="info-field">
                    <label class="info-label">Fecha de Registro</label>
                    <div class="info-value">{{ formatearFecha(cliente.creadoISO) }}</div>
                  </div>
                </div>
              </div>

              <!-- Estado del Préstamo -->
              <form [formGroup]="estadoForm" (ngSubmit)="actualizarEstado()">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Estado de la Solicitud</label>
                    <select 
                      class="form-select form-input" 
                      formControlName="estado"
                      [class.is-invalid]="estadoForm.get('estado')?.invalid && estadoForm.get('estado')?.touched">
                      <option value="Pendiente">Pendiente</option>
                      <option value="Aprobado">Aprobado</option>
                      <option value="Rechazado">Rechazado</option>
                    </select>
                  </div>
                  <div class="col-md-6 mb-3 d-flex align-items-end">
                    <button 
                      type="submit" 
                      class="btn btn-primary"
                      [disabled]="estadoForm.invalid || actualizando">
                      <span *ngIf="actualizando" class="spinner-border spinner-border-sm me-2"></span>
                      {{ actualizando ? 'Actualizando...' : 'Actualizar Estado' }}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <!-- Botones -->
            <div class="form-actions">
              <button 
                type="button" 
                class="btn btn-secondary"
                (click)="volver()">
                <i class="fas fa-arrow-left me-2"></i>
                Volver a Clientes
              </button>
              <button 
                type="button" 
                class="btn btn-success"
                (click)="enviarWhatsApp()">
                <i class="fab fa-whatsapp me-2"></i>
                Enviar por WhatsApp
              </button>
            </div>
          </div>

          <div *ngIf="!cliente" class="error-message">
            <div class="card">
              <div class="card-body text-center">
                <p>No se encontraron datos del cliente. Por favor, regrese a la lista de clientes.</p>
                <button class="btn btn-primary" (click)="volver()">
                  <i class="fas fa-users me-2"></i>
                  Ir a Clientes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .form-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
      padding: 40px;
      margin: 20px 0;
    }

    .form-title {
      font-size: 2rem;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 8px;
    }

    .form-subtitle {
      color: #6c757d;
      font-size: 1rem;
      margin-bottom: 0;
    }

    .info-section {
      margin-bottom: 40px;
      padding-bottom: 30px;
      border-bottom: 1px solid #e9ecef;
    }

    .info-section:last-of-type {
      border-bottom: none;
    }

    .section-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 30px;
      text-align: left;
    }

    .info-field {
      margin-bottom: 20px;
    }

    .info-label {
      font-weight: 500;
      color: #6c757d;
      font-size: 0.9rem;
      margin-bottom: 5px;
      display: block;
    }

    .info-value {
      font-size: 1rem;
      color: #2c3e50;
      font-weight: 500;
      padding: 8px 0;
      border-bottom: 1px solid #f1f3f4;
    }

    .form-label {
      font-weight: 500;
      color: #495057;
      margin-bottom: 8px;
      font-size: 0.95rem;
    }

    .form-input {
      border: 1px solid #e9ecef;
      border-radius: 8px;
      padding: 12px 16px;
      font-size: 1rem;
      transition: all 0.3s ease;
      background-color: #fff;
    }

    .form-input:focus {
      border-color: #007bff;
      box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
      outline: 0;
    }

    .form-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 40px;
      padding-top: 30px;
      border-top: 1px solid #e9ecef;
    }

    .btn {
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.3s ease;
      border: none;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #5a6268;
      color: white;
    }

    .btn-primary {
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-success {
      background-color: #28a745;
      color: white;
    }

    .btn-success:hover {
      background-color: #218838;
      color: white;
    }

    .btn:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }

    .is-invalid {
      border-color: #dc3545;
    }

    @media (max-width: 768px) {
      .form-card {
        padding: 20px;
        margin: 10px;
      }

      .form-title {
        font-size: 1.75rem;
      }

      .form-actions {
        flex-direction: column;
        gap: 15px;
      }

      .form-actions button {
        width: 100%;
      }
    }
  `]
})
export class ClienteDetalleComponent implements OnInit {
  cliente: Solicitud | null = null;
  estadoForm: FormGroup;
  actualizando = false;
  
  // Cached values to prevent ExpressionChangedAfterItHasBeenCheckedError
  private cachedTiempoFuncionamiento: string = '';
  private cachedRubro: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private solicitudesService: SolicitudesService,
    private snackBar: MatSnackBar
  ) {
    this.estadoForm = this.fb.group({
      estado: ['', Validators.required]
    });

    // Obtener cliente del estado de navegación
    const navigation = this.router.getCurrentNavigation();
    this.cliente = navigation?.extras?.state?.['cliente'] || null;
  }

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/ingreso']);
      return;
    }

    if (!this.cliente) {
      // Intentar recuperar del session storage si se perdió el estado
      const clienteStorage = sessionStorage.getItem('cliente_detalle');
      if (clienteStorage) {
        this.cliente = JSON.parse(clienteStorage);
      }
    } else {
      // Guardar en session storage para mantener el estado
      sessionStorage.setItem('cliente_detalle', JSON.stringify(this.cliente));
    }

    if (this.cliente) {
      this.estadoForm.patchValue({
        estado: this.cliente.estado
      });
      
      // Calculate random values once during initialization
      this.cachedTiempoFuncionamiento = this.calculateTiempoFuncionamiento();
      this.cachedRubro = this.calculateRubro();
    }
  }

  getNombre(): string {
    if (!this.cliente) return 'N/A';
    const nombreCompleto = this.cliente.cliente.nombre.split(' ');
    return nombreCompleto[0] || 'N/A';
  }

  getApellido(): string {
    if (!this.cliente) return 'N/A';
    const nombreCompleto = this.cliente.cliente.nombre.split(' ');
    return nombreCompleto.slice(1).join(' ') || 'N/A';
  }

  getEmail(): string {
    // Como no tenemos email en el modelo actual, generamos uno basado en el nombre
    if (!this.cliente) return 'N/A';
    const nombre = this.getNombre().toLowerCase();
    const apellido = this.getApellido().toLowerCase().split(' ')[0];
    return `${nombre}.${apellido}@example.com`;
  }

  getRUC(): string {
    // Simulamos un RUC basado en el DNI
    if (!this.cliente) return 'N/A';
    return `20${this.cliente.cliente.documento}1`;
  }

  getNombreNegocio(): string {
    // Simulamos un nombre de negocio
    if (!this.cliente) return 'N/A';
    const apellido = this.getApellido().split(' ')[0];
    return `Empresa ${apellido} SAC`;
  }

  getRubro(): string {
    return this.cachedRubro || 'N/A';
  }

  getTiempoFuncionamiento(): string {
    return this.cachedTiempoFuncionamiento || 'N/A';
  }

  private calculateRubro(): string {
    // Simulamos un rubro basado en el monto
    if (!this.cliente) return 'N/A';
    if (this.cliente.monto < 10000) return 'Comercio Minorista';
    if (this.cliente.monto < 50000) return 'Servicios Generales';
    return 'Manufactura';
  }

  private calculateTiempoFuncionamiento(): string {
    // Simulamos tiempo de funcionamiento
    const años = Math.floor(Math.random() * 5) + 1;
    const meses = Math.floor(Math.random() * 12);
    return `${años} años y ${meses} meses`;
  }

  getDireccionNegocio(): string {
    // Usamos la misma dirección del cliente
    return this.cliente?.direccion || 'N/A';
  }

  getTelefonoNegocio(): string {
    // Usamos el mismo teléfono del cliente
    return this.cliente?.whatsapp || 'N/A';
  }

  formatearFecha(isoString: string): string {
    return new Date(isoString).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  actualizarEstado(): void {
    if (!this.cliente || this.estadoForm.invalid) return;

    this.actualizando = true;
    const nuevoEstado = this.estadoForm.get('estado')?.value;

    // Actualizar el estado en localStorage
    const solicitudes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
    const index = solicitudes.findIndex((s: Solicitud) => s.id === this.cliente!.id);
    
    if (index !== -1) {
      solicitudes[index].estado = nuevoEstado;
      localStorage.setItem('solicitudes', JSON.stringify(solicitudes));
      
      // Actualizar el cliente local
      this.cliente.estado = nuevoEstado;
      sessionStorage.setItem('cliente_detalle', JSON.stringify(this.cliente));

      this.snackBar.open('Estado actualizado exitosamente', 'Cerrar', {
        duration: 3000,
        panelClass: 'success-snackbar'
      });
    } else {
      this.snackBar.open('Error al actualizar el estado', 'Cerrar', {
        duration: 3000,
        panelClass: 'error-snackbar'
      });
    }

    this.actualizando = false;
  }

  enviarWhatsApp(): void {
    if (this.cliente) {
      this.solicitudesService.enviarPorWhatsApp(this.cliente);
    }
  }

  volver(): void {
    sessionStorage.removeItem('cliente_detalle');
    this.router.navigate(['/clientes']);
  }
}