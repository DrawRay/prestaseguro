import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-ingreso',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6 col-lg-5">
          <div class="card shadow">
            <div class="card-body p-5">
              <div class="text-center mb-4">
                <h2 class="text-primary">Ingreso de Asesor</h2>
                <p class="text-muted">Accede a tu panel de control</p>
              </div>

              <form [formGroup]="loginForm" (ngSubmit)="onLogin()">
                <div class="mb-3">
                  <label for="usuario" class="form-label">Usuario</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    id="usuario"
                    formControlName="usuario"
                    placeholder="Ingresa tu usuario"
                    [class.is-invalid]="loginForm.get('usuario')?.invalid && loginForm.get('usuario')?.touched">
                  <div class="invalid-feedback" *ngIf="loginForm.get('usuario')?.invalid && loginForm.get('usuario')?.touched">
                    El usuario es requerido
                  </div>
                </div>

                <div class="mb-3">
                  <label for="password" class="form-label">Contraseña</label>
                  <input 
                    type="password" 
                    class="form-control" 
                    id="password"
                    formControlName="password"
                    placeholder="Ingresa tu contraseña"
                    [class.is-invalid]="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                  <div class="invalid-feedback" *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched">
                    La contraseña es requerida
                  </div>
                </div>

                <div class="mb-3 form-check">
                  <input type="checkbox" class="form-check-input" id="recordar" formControlName="recordar">
                  <label class="form-check-label" for="recordar">
                    Recordar sesión
                  </label>
                </div>

                <div class="d-grid">
                  <button 
                    type="submit" 
                    class="btn btn-primary btn-lg"
                    [disabled]="loginForm.invalid || loading">
                    <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                    {{ loading ? 'Ingresando...' : 'Ingresar' }}
                  </button>
                </div>
              </form>

              <div *ngIf="errorMessage" class="alert alert-danger mt-3">
                {{ errorMessage }}
              </div>

              <div class="text-center mt-4">
                <small class="text-muted">
                  ¿Olvidaste tu contraseña? 
                  <a href="#" class="text-primary">Recuperar aquí</a>
                </small>
              </div>

              <hr class="my-4">

              <div class="text-center">
                <h6 class="text-muted mb-3">Usuarios de prueba:</h6>
                <div class="row">
                  <div class="col-12">
                    <small class="text-info d-block">Usuario: ana.salazar | Contraseña: 123456</small>
                    <small class="text-info d-block">Usuario: luis.paredes | Contraseña: 123456</small>
                    <small class="text-info d-block">Usuario: carla.rios | Contraseña: 123456</small>
                  </div>
                </div>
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
    
    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border: none;
      border-radius: 25px;
    }
    
    .btn-primary:hover {
      background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
    }
    
    .form-control {
      border-radius: 10px;
      border: 2px solid #e9ecef;
      padding: 12px 15px;
    }
    
    .form-control:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
    }
    
    .text-primary {
      color: #667eea !important;
    }
  `]
})
export class IngresoComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      usuario: ['', Validators.required],
      password: ['', Validators.required],
      recordar: [false]
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    const { usuario, password, recordar } = this.loginForm.value;

    // Simular delay de autenticación
    setTimeout(() => {
      const loginExitoso = this.authService.login(usuario, password, recordar);
      
      if (loginExitoso) {
        // Redirigir al inicio
        this.router.navigate(['/']);
      } else {
        this.errorMessage = 'Usuario o contraseña incorrectos';
      }

      this.loading = false;
    }, 1500);
  }
}