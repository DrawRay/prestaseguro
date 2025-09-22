import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card shadow">
            <div class="card-body p-5">
              <h1 class="text-center mb-4 text-primary">Nosotros</h1>
              
              <div class="row mb-4">
                <div class="col-md-6">
                  <img src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg" 
                       class="img-fluid rounded" alt="Equipo CrediLima">
                </div>
                <div class="col-md-6">
                  <h3 class="text-success">¿Quiénes Somos?</h3>
                  <p class="text-muted">
                    CrediLima es una microfinanciera comprometida con el desarrollo económico 
                    de pequeños empresarios y emprendedores en el Perú.
                  </p>
                  <p class="text-muted">
                    Con más de 10 años de experiencia, hemos ayudado a miles de familias 
                    a hacer crecer sus negocios con préstamos rápidos y confiables.
                  </p>
                </div>
              </div>

              <div class="row">
                <div class="col-md-4 text-center mb-3">
                  <div class="card border-primary">
                    <div class="card-body">
                      <i class="fas fa-handshake fa-3x text-primary mb-3"></i>
                      <h5>Confianza</h5>
                      <p class="small text-muted">Más de 50,000 clientes satisfechos</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 text-center mb-3">
                  <div class="card border-success">
                    <div class="card-body">
                      <i class="fas fa-clock fa-3x text-success mb-3"></i>
                      <h5>Rapidez</h5>
                      <p class="small text-muted">Aprobación en menos de 24 horas</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-4 text-center mb-3">
                  <div class="card border-warning">
                    <div class="card-body">
                      <i class="fas fa-shield-alt fa-3x text-warning mb-3"></i>
                      <h5>Seguridad</h5>
                      <p class="small text-muted">Procesos transparentes y seguros</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="mt-4">
                <h4 class="text-center text-primary">Nuestra Misión</h4>
                <p class="text-center text-muted">
                  Brindar soluciones financieras accesibles y oportunas que impulsen 
                  el crecimiento de micro y pequeñas empresas, contribuyendo al 
                  desarrollo económico del país.
                </p>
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
    
    .card-body {
      padding: 2rem;
    }
    
    .fas {
      color: #007bff;
    }
    
    h1 {
      font-weight: 300;
    }
    
    .border-primary {
      border-color: #007bff !important;
    }
    
    .border-success {
      border-color: #28a745 !important;
    }
    
    .border-warning {
      border-color: #ffc107 !important;
    }
  `]
})
export class NosotrosComponent {}