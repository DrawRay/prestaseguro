import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { Cliente } from '../../models/cliente.model';
import { SolicitudesService } from '../../services/solicitudes.service';
import { Asesor } from '../../models/solicitud.model';

@Component({
  selector: 'app-solicitud',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatIconModule
  ],
  template: `
    <div class="container">
      <div class="form-card" *ngIf="cliente">
        <h2>Solicitud de Préstamo</h2>
        <p>Complete los datos para su solicitud de préstamo</p>

        <form [formGroup]="solicitudForm" (ngSubmit)="enviarSolicitud()">
          <!-- Datos del Cliente (readonly) -->
          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Tipo de Documento</mat-label>
              <input matInput [value]="cliente.tipo" readonly class="readonly-field">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Número de Documento</mat-label>
              <input matInput [value]="cliente.documento" readonly class="readonly-field">
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" class="full-width">
            <mat-label>{{ cliente.tipo === 'DNI' ? 'Nombre Completo' : 'Razón Social' }}</mat-label>
            <input matInput [value]="cliente.nombre" readonly class="readonly-field">
          </mat-form-field>

          <!-- Datos de la Solicitud -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Dirección</mat-label>
            <input matInput formControlName="direccion" placeholder="Ej: Av. Los Próceres 123, Lima">
            <mat-error *ngIf="solicitudForm.get('direccion')?.hasError('required')">
              La dirección es requerida
            </mat-error>
            <mat-error *ngIf="solicitudForm.get('direccion')?.hasError('minlength')">
              La dirección debe tener al menos 5 caracteres
            </mat-error>
          </mat-form-field>

          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>WhatsApp</mat-label>
              <input matInput formControlName="whatsapp" placeholder="987654321" type="tel">
              <mat-error *ngIf="solicitudForm.get('whatsapp')?.hasError('required')">
                El WhatsApp es requerido
              </mat-error>
              <mat-error *ngIf="solicitudForm.get('whatsapp')?.hasError('pattern')">
                Ingrese entre 9 y 12 dígitos
              </mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Monto a Solicitar (S/)</mat-label>
              <input matInput formControlName="monto" type="number" placeholder="5000">
              <mat-error *ngIf="solicitudForm.get('monto')?.hasError('required')">
                El monto es requerido
              </mat-error>
              <mat-error *ngIf="solicitudForm.get('monto')?.hasError('min')">
                El monto debe ser mayor a 0
              </mat-error>
            </mat-form-field>
          </div>

          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Plazo</mat-label>
              <mat-select formControlName="plazoMeses">
                <mat-option value="3">3 meses</mat-option>
                <mat-option value="6">6 meses</mat-option>
                <mat-option value="9">9 meses</mat-option>
                <mat-option value="12">12 meses</mat-option>
                <mat-option value="18">18 meses</mat-option>
                <mat-option value="24">24 meses</mat-option>
              </mat-select>
              <mat-error *ngIf="solicitudForm.get('plazoMeses')?.hasError('required')">
                Seleccione un plazo
              </mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Asesor de Ventas</mat-label>
              <mat-select formControlName="asesor">
                <mat-option *ngFor="let asesor of asesores" [value]="asesor">
                  {{ asesor.nombre }}
                </mat-option>
              </mat-select>
              <mat-error *ngIf="solicitudForm.get('asesor')?.hasError('required')">
                Seleccione un asesor
              </mat-error>
            </mat-form-field>
          </div>

          <div class="form-row">
            <mat-form-field appearance="outline">
              <mat-label>Fecha de Visita</mat-label>
              <input matInput [matDatepicker]="picker" formControlName="fechaVisita" [min]="minDate">
              <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
              <mat-datepicker #picker></mat-datepicker>
              <mat-error *ngIf="solicitudForm.get('fechaVisita')?.hasError('required')">
                Seleccione una fecha
              </mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Hora de Visita</mat-label>
              <input matInput formControlName="horaVisita" type="time">
              <mat-error *ngIf="solicitudForm.get('horaVisita')?.hasError('required')">
                Seleccione una hora
              </mat-error>
            </mat-form-field>
          </div>

          <div class="form-actions">
            <button mat-button type="button" (click)="volver()">
              <mat-icon>arrow_back</mat-icon>
              Volver
            </button>
            <button 
              mat-raised-button 
              color="primary" 
              type="submit"
              [disabled]="solicitudForm.invalid || enviando">
              <mat-icon *ngIf="!enviando">send</mat-icon>
              <mat-icon *ngIf="enviando">hourglass_empty</mat-icon>
              {{ enviando ? 'Enviando...' : 'Programar visita y enviar' }}
            </button>
          </div>
        </form>
      </div>

      <div *ngIf="!cliente" class="error-message">
        <mat-card>
          <mat-card-content>
            <p>No se encontraron datos del cliente. Por favor, regrese al inicio y busque nuevamente.</p>
            <button mat-raised-button color="primary" (click)="volver()">
              <mat-icon>home</mat-icon>
              Ir al Inicio
            </button>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .form-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 30px;
    }

    .readonly-field {
      background-color: #f5f5f5;
    }

    h2 {
      color: #333;
      margin-bottom: 8px;
    }

    p {
      color: #666;
      margin-bottom: 30px;
    }

    @media (max-width: 768px) {
      .form-actions {
        flex-direction: column-reverse;
        gap: 10px;
      }
      
      .form-actions button {
        width: 100%;
      }
    }
  `]
})
export class SolicitudComponent implements OnInit {
  solicitudForm: FormGroup;
  cliente: Cliente | null = null;
  asesores: Asesor[] = [];
  minDate = new Date();
  enviando = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private solicitudesService: SolicitudesService,
    private snackBar: MatSnackBar
  ) {
    this.solicitudForm = this.fb.group({
      direccion: ['', [Validators.required, Validators.minLength(5)]],
      whatsapp: ['', [Validators.required, Validators.pattern(/^\d{9,12}$/)]],
      monto: [null, [Validators.required, Validators.min(1)]],
      plazoMeses: [null, Validators.required],
      asesor: [null, Validators.required],
      fechaVisita: [null, Validators.required],
      horaVisita: ['', Validators.required]
    });

    // Obtener cliente del estado de navegación
    const navigation = this.router.getCurrentNavigation();
    this.cliente = navigation?.extras?.state?.['cliente'] || null;
  }

  ngOnInit(): void {
    this.asesores = this.solicitudesService.getAsesores();
    
    if (!this.cliente) {
      // Intentar recuperar del session storage si se perdió el estado
      const clienteStorage = sessionStorage.getItem('cliente_actual');
      if (clienteStorage) {
        this.cliente = JSON.parse(clienteStorage);
      }
    } else {
      // Guardar en session storage para mantener el estado
      sessionStorage.setItem('cliente_actual', JSON.stringify(this.cliente));
    }
  }

  enviarSolicitud(): void {
    if (this.solicitudForm.invalid || !this.cliente) return;

    this.enviando = true;

    const formValue = this.solicitudForm.value;
    
    // Combinar fecha y hora para crear ISO string en zona horaria Lima
    const fechaVisita = new Date(formValue.fechaVisita);
    const [hora, minuto] = formValue.horaVisita.split(':');
    fechaVisita.setHours(parseInt(hora), parseInt(minuto), 0, 0);
    
    // Convertir a zona horaria Lima (UTC-5)
    const visitaISO = new Date(fechaVisita.getTime() - (5 * 60 * 60 * 1000)).toISOString();

    try {
      const solicitud = this.solicitudesService.crearSolicitud(
        this.cliente,
        formValue.direccion,
        formValue.whatsapp,
        formValue.monto,
        formValue.plazoMeses,
        formValue.asesor,
        visitaISO
      );

      // Mostrar confirmación
      this.snackBar.open('Solicitud creada exitosamente', 'Cerrar', {
        duration: 3000,
        panelClass: 'success-snackbar'
      });

      // Enviar por WhatsApp
      setTimeout(() => {
        this.solicitudesService.enviarPorWhatsApp(solicitud);
        this.enviando = false;
        
        // Limpiar session storage
        sessionStorage.removeItem('cliente_actual');
        
        // Navegar al inicio
        this.router.navigate(['/']);
      }, 1500);

    } catch (error) {
      this.enviando = false;
      this.snackBar.open('Error al crear la solicitud', 'Cerrar', {
        duration: 3000,
        panelClass: 'error-snackbar'
      });
    }
  }

  volver(): void {
    sessionStorage.removeItem('cliente_actual');
    this.router.navigate(['/']);
  }
}