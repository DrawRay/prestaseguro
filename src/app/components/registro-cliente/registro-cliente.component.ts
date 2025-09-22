import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { v4 as uuidv4 } from 'uuid';
import { AuthService } from '../../services/auth.service';
import { SolicitudesService } from '../../services/solicitudes.service';
import { Solicitud } from '../../models/solicitud.model';

@Component({
  selector: 'app-registro-cliente',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-4">
      <div class="row justify-content-center">
        <div class="col-lg-8 col-md-10">
          <div class="form-card">
            <!-- Header -->
            <div class="text-center mb-4">
              <h1 class="form-title">Registro de Cliente</h1>
              <p class="form-subtitle">Complete el formulario para registrar un nuevo cliente.</p>
            </div>

            <form [formGroup]="clienteForm" (ngSubmit)="guardarCliente()">
              <!-- Datos Personales -->
              <div class="form-section">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Nombre</label>
                    <input 
                      type="text" 
                      class="form-control form-input" 
                      formControlName="nombre"
                      placeholder="John"
                      [class.is-invalid]="clienteForm.get('nombre')?.invalid && clienteForm.get('nombre')?.touched">
                    <div class="invalid-feedback" *ngIf="clienteForm.get('nombre')?.invalid && clienteForm.get('nombre')?.touched">
                      El nombre es requerido
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Apellido</label>
                    <input 
                      type="text" 
                      class="form-control form-input" 
                      formControlName="apellido"
                      placeholder="Doe"
                      [class.is-invalid]="clienteForm.get('apellido')?.invalid && clienteForm.get('apellido')?.touched">
                    <div class="invalid-feedback" *ngIf="clienteForm.get('apellido')?.invalid && clienteForm.get('apellido')?.touched">
                      El apellido es requerido
                    </div>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">DNI</label>
                  <input 
                    type="text" 
                    class="form-control form-input" 
                    formControlName="dni"
                    placeholder="12345678"
                    maxlength="8"
                    [class.is-invalid]="clienteForm.get('dni')?.invalid && clienteForm.get('dni')?.touched">
                  <div class="invalid-feedback" *ngIf="clienteForm.get('dni')?.invalid && clienteForm.get('dni')?.touched">
                    <span *ngIf="clienteForm.get('dni')?.hasError('required')">El DNI es requerido</span>
                    <span *ngIf="clienteForm.get('dni')?.hasError('pattern')">El DNI debe tener 8 dígitos</span>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Teléfono</label>
                  <input 
                    type="tel" 
                    class="form-control form-input" 
                    formControlName="telefono"
                    placeholder="987654321"
                    [class.is-invalid]="clienteForm.get('telefono')?.invalid && clienteForm.get('telefono')?.touched">
                  <div class="invalid-feedback" *ngIf="clienteForm.get('telefono')?.invalid && clienteForm.get('telefono')?.touched">
                    <span *ngIf="clienteForm.get('telefono')?.hasError('required')">El teléfono es requerido</span>
                    <span *ngIf="clienteForm.get('telefono')?.hasError('pattern')">Ingrese un teléfono válido (9 dígitos)</span>
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Correo Electrónico</label>
                  <input 
                    type="email" 
                    class="form-control form-input" 
                    formControlName="email"
                    placeholder="john.doe@example.com"
                    [class.is-invalid]="clienteForm.get('email')?.invalid && clienteForm.get('email')?.touched">
                  <div class="invalid-feedback" *ngIf="clienteForm.get('email')?.invalid && clienteForm.get('email')?.touched">
                    <span *ngIf="clienteForm.get('email')?.hasError('required')">El correo es requerido</span>
                    <span *ngIf="clienteForm.get('email')?.hasError('email')">Ingrese un correo válido</span>
                  </div>
                </div>

                <div class="mb-4">
                  <label class="form-label">Dirección de Domicilio</label>
                  <input 
                    type="text" 
                    class="form-control form-input" 
                    formControlName="direccion"
                    placeholder="Av. Siempre Viva 123"
                    [class.is-invalid]="clienteForm.get('direccion')?.invalid && clienteForm.get('direccion')?.touched">
                  <div class="invalid-feedback" *ngIf="clienteForm.get('direccion')?.invalid && clienteForm.get('direccion')?.touched">
                    La dirección es requerida
                  </div>
                </div>
              </div>

              <!-- Información del Negocio -->
              <div class="form-section">
                <h2 class="section-title">Información del Negocio</h2>
                <p class="section-subtitle">Complete los siguientes campos para registrar su negocio.</p>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">RUC</label>
                    <input 
                      type="text" 
                      class="form-control form-input" 
                      formControlName="ruc"
                      placeholder="Ingrese el RUC"
                      maxlength="11">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Nombre del Negocio</label>
                    <input 
                      type="text" 
                      class="form-control form-input" 
                      formControlName="nombreNegocio"
                      placeholder="Ingrese el nombre del negocio">
                  </div>
                </div>

                <div class="mb-3">
                  <label class="form-label">Rubro</label>
                  <input 
                    type="text" 
                    class="form-control form-input" 
                    formControlName="rubro"
                    placeholder="Ingrese el rubro del negocio">
                </div>

                <div class="mb-3">
                  <label class="form-label">Tiempo de Funcionamiento</label>
                  <input 
                    type="text" 
                    class="form-control form-input" 
                    formControlName="tiempoFuncionamiento"
                    placeholder="Ej: 2 años y 6 meses">
                </div>

                <div class="mb-3">
                  <label class="form-label">Dirección</label>
                  <input 
                    type="text" 
                    class="form-control form-input" 
                    formControlName="direccionNegocio"
                    placeholder="Ingrese la dirección">
                </div>

                <div class="mb-4">
                  <label class="form-label">Teléfono</label>
                  <input 
                    type="tel" 
                    class="form-control form-input" 
                    formControlName="telefonoNegocio"
                    placeholder="Ingrese el teléfono">
                </div>
              </div>

              <!-- Información del Préstamo -->
              <div class="form-section">
                <h2 class="section-title">Información del Préstamo</h2>
                
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Monto Solicitado (S/)</label>
                    <input 
                      type="number" 
                      class="form-control form-input" 
                      formControlName="monto"
                      placeholder="5000"
                      min="1"
                      [class.is-invalid]="clienteForm.get('monto')?.invalid && clienteForm.get('monto')?.touched">
                    <div class="invalid-feedback" *ngIf="clienteForm.get('monto')?.invalid && clienteForm.get('monto')?.touched">
                      <span *ngIf="clienteForm.get('monto')?.hasError('required')">El monto es requerido</span>
                      <span *ngIf="clienteForm.get('monto')?.hasError('min')">El monto debe ser mayor a 0</span>
                    </div>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Plazo</label>
                    <select 
                      class="form-select form-input" 
                      formControlName="plazoMeses"
                      [class.is-invalid]="clienteForm.get('plazoMeses')?.invalid && clienteForm.get('plazoMeses')?.touched">
                      <option value="">Seleccionar plazo</option>
                      <option value="3">3 meses</option>
                      <option value="6">6 meses</option>
                      <option value="9">9 meses</option>
                      <option value="12">12 meses</option>
                      <option value="18">18 meses</option>
                      <option value="24">24 meses</option>
                    </select>
                    <div class="invalid-feedback" *ngIf="clienteForm.get('plazoMeses')?.invalid && clienteForm.get('plazoMeses')?.touched">
                      Seleccione un plazo
                    </div>
                  </div>
                </div>

                <div class="mb-4">
                  <label class="form-label">Estado de la Solicitud</label>
                  <select 
                    class="form-select form-input" 
                    formControlName="estado"
                    [class.is-invalid]="clienteForm.get('estado')?.invalid && clienteForm.get('estado')?.touched">
                    <option value="">Seleccionar estado</option>
                    <option value="Pendiente">Pendiente</option>
                    <option value="Aprobado">Aprobado</option>
                    <option value="Rechazado">Rechazado</option>
                  </select>
                  <div class="invalid-feedback" *ngIf="clienteForm.get('estado')?.invalid && clienteForm.get('estado')?.touched">
                    Seleccione un estado
                  </div>
                </div>
              </div>

              <!-- Botones -->
              <div class="form-actions">
                <button 
                  type="button" 
                  class="btn btn-cancel"
                  (click)="cancelar()">
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  class="btn btn-save"
                  [disabled]="clienteForm.invalid || guardando">
                  <span *ngIf="guardando" class="spinner-border spinner-border-sm me-2"></span>
                  {{ guardando ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </form>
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

    .form-section {
      margin-bottom: 40px;
    }

    .section-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 8px;
      text-align: center;
    }

    .section-subtitle {
      color: #6c757d;
      font-size: 0.95rem;
      text-align: center;
      margin-bottom: 30px;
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

    .form-input::placeholder {
      color: #adb5bd;
      font-size: 0.95rem;
    }

    .form-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 40px;
      padding-top: 30px;
      border-top: 1px solid #e9ecef;
    }

    .btn-cancel {
      background-color: #6c757d;
      border: none;
      color: white;
      padding: 12px 30px;
      border-radius: 8px;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .btn-cancel:hover {
      background-color: #5a6268;
      color: white;
    }

    .btn-save {
      background-color: #007bff;
      border: none;
      color: white;
      padding: 12px 30px;
      border-radius: 8px;
      font-weight: 500;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .btn-save:hover:not(:disabled) {
      background-color: #0056b3;
    }

    .btn-save:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }

    .is-invalid {
      border-color: #dc3545;
    }

    .invalid-feedback {
      display: block;
      width: 100%;
      margin-top: 0.25rem;
      font-size: 0.875rem;
      color: #dc3545;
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
        flex-direction: column-reverse;
        gap: 15px;
      }

      .form-actions button {
        width: 100%;
      }
    }
  `]
})
export class RegistroClienteComponent {
  clienteForm!: FormGroup;
  guardando = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private solicitudesService: SolicitudesService,
    private snackBar: MatSnackBar
  ) {
    this.clienteForm = this.fb.group({
      // Datos personales
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      email: ['', [Validators.required, Validators.email]],
      direccion: ['', Validators.required],
      
      // Información del negocio (opcionales)
      ruc: ['', Validators.pattern(/^\d{11}$/)],
      nombreNegocio: [''],
      rubro: [''],
      tiempoFuncionamiento: [''],
      direccionNegocio: [''],
      telefonoNegocio: [''],
      
      // Información del préstamo
      monto: [null, [Validators.required, Validators.min(1)]],
      plazoMeses: [null, Validators.required],
      estado: ['', Validators.required]
    });

    // Verificar autenticación
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/ingreso']);
      return;
    }
  }

  guardarCliente(): void {
    if (this.clienteForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.guardando = true;
    const formValue = this.clienteForm.value;
    const currentUser = this.authService.getCurrentUser();

    if (!currentUser) {
      this.router.navigate(['/ingreso']);
      return;
    }

    // Crear cliente
    const nombreCompleto = `${formValue.nombre} ${formValue.apellido}`;
    const cliente = {
      tipo: 'DNI' as const,
      documento: formValue.dni,
      nombre: nombreCompleto
    };

    // Obtener asesor actual
    const asesores = this.solicitudesService.getAsesores();
    const asesorActual = asesores.find(a => a.nombre === currentUser.nombre);

    if (!asesorActual) {
      this.snackBar.open('Error: No se pudo identificar el asesor', 'Cerrar', {
        duration: 3000,
        panelClass: 'error-snackbar'
      });
      this.guardando = false;
      return;
    }

    // Crear solicitud con estado personalizado
    const solicitud: Solicitud = {
      id: uuidv4(),
      cliente: cliente,
      direccion: formValue.direccion,
      whatsapp: formValue.telefono,
      monto: formValue.monto,
      plazoMeses: formValue.plazoMeses,
      asesor: {
        nombre: asesorActual.nombre,
        telefonoE164: asesorActual.telefonoE164
      },
      visitaISO: new Date().toISOString(), // Fecha actual como fecha de visita
      creadoISO: new Date().toISOString(),
      estado: formValue.estado // Agregar el estado personalizado
    };

    // Guardar en localStorage
    const solicitudesExistentes = JSON.parse(localStorage.getItem('solicitudes') || '[]');
    solicitudesExistentes.push(solicitud);
    localStorage.setItem('solicitudes', JSON.stringify(solicitudesExistentes));

    // Mostrar mensaje de éxito
    this.snackBar.open('Cliente registrado exitosamente', 'Cerrar', {
      duration: 3000,
      panelClass: 'success-snackbar'
    });

    // Redirigir después de un breve delay
    setTimeout(() => {
      this.guardando = false;
      this.router.navigate(['/clientes']);
    }, 1500);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.clienteForm.controls).forEach(key => {
      const control = this.clienteForm.get(key);
      control?.markAsTouched();
    });
  }

  cancelar(): void {
    this.router.navigate(['/clientes']);
  }
}