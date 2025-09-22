import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface UsuarioSesion {
  usuario: string;
  nombre: string;
  timestamp: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<UsuarioSesion | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  // Usuarios de prueba
  private usuarios = [
    { usuario: 'ana.salazar', password: '123456', nombre: 'Ana Salazar' },
    { usuario: 'luis.paredes', password: '123456', nombre: 'Luis Paredes' },
    { usuario: 'carla.rios', password: '123456', nombre: 'Carla Ríos' }
  ];

  constructor() {
    // Verificar si hay una sesión activa al inicializar
    this.checkExistingSession();
  }

  private checkExistingSession(): void {
    const sesionLocal = localStorage.getItem('sesion_asesor');
    const sesionSession = sessionStorage.getItem('sesion_asesor');
    
    if (sesionLocal) {
      const sesion = JSON.parse(sesionLocal);
      this.currentUserSubject.next(sesion);
    } else if (sesionSession) {
      const sesion = JSON.parse(sesionSession);
      this.currentUserSubject.next(sesion);
    }
  }

  login(usuario: string, password: string, recordar: boolean): boolean {
    const usuarioEncontrado = this.usuarios.find(
      u => u.usuario === usuario && u.password === password
    );

    if (usuarioEncontrado) {
      const sesion: UsuarioSesion = {
        usuario: usuarioEncontrado.usuario,
        nombre: usuarioEncontrado.nombre,
        timestamp: new Date().toISOString()
      };

      if (recordar) {
        localStorage.setItem('sesion_asesor', JSON.stringify(sesion));
      } else {
        sessionStorage.setItem('sesion_asesor', JSON.stringify(sesion));
      }

      this.currentUserSubject.next(sesion);
      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('sesion_asesor');
    sessionStorage.removeItem('sesion_asesor');
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): UsuarioSesion | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }

  getUserName(): string {
    const user = this.getCurrentUser();
    return user ? user.nombre : '';
  }
}