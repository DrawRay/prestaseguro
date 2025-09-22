import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { Solicitud, Asesor } from '../models/solicitud.model';
import { Cliente } from '../models/cliente.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {
  private readonly STORAGE_KEY = 'solicitudes';
  
  private asesores: Asesor[] = [
    { nombre: 'Ana Salazar', telefonoE164: '+51996912006' },
    { nombre: 'Luis Paredes', telefonoE164: '+51976543210' },
    { nombre: 'Carla Ríos', telefonoE164: '+51965432109' }
  ];

  constructor(private authService: AuthService) {}

  getAsesores(): Asesor[] {
    return [...this.asesores];
  }

  crearSolicitud(
    cliente: Cliente,
    direccion: string,
    whatsapp: string,
    monto: number,
    plazoMeses: number,
    asesor: Asesor,
    visitaISO: string
  ): Solicitud {
    const solicitud: Solicitud = {
      id: uuidv4(),
      cliente: {
        tipo: cliente.tipo,
        documento: cliente.documento,
        nombre: cliente.nombre
      },
      direccion,
      whatsapp,
      monto,
      plazoMeses,
      asesor: {
        nombre: asesor.nombre,
        telefonoE164: asesor.telefonoE164
      },
      visitaISO,
      creadoISO: new Date().toISOString(),
      estado: 'Pendiente'
    };

    this.guardarEnStorage(solicitud);
    return solicitud;
  }

  private guardarEnStorage(solicitud: Solicitud): void {
    const solicitudes = this.getSolicitudesFromStorage();
    solicitudes.push(solicitud);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(solicitudes));
  }

  getSolicitudes(): Observable<Solicitud[]> {
    const todasLasSolicitudes = this.getSolicitudesFromStorage();
    const currentUser = this.authService.getCurrentUser();
    
    if (!currentUser) {
      return of([]);
    }

    // Filtrar solicitudes solo del asesor logueado
    const solicitudesFiltradas = todasLasSolicitudes.filter(
      solicitud => solicitud.asesor.nombre === currentUser.nombre
    );

    return of(solicitudesFiltradas);
  }

  private getSolicitudesFromStorage(): Solicitud[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  generarMensajeWhatsApp(solicitud: Solicitud): string {
    const fechaVisita = new Date(solicitud.visitaISO);
    const fechaStr = fechaVisita.toLocaleDateString('es-PE');
    const horaStr = fechaVisita.toLocaleTimeString('es-PE', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    const mensaje = `Nueva solicitud de préstamo
Cliente: ${solicitud.cliente.nombre}
Doc: ${solicitud.cliente.tipo} ${solicitud.cliente.documento}
Dirección: ${solicitud.direccion}
WhatsApp: ${solicitud.whatsapp}
Monto: S/ ${solicitud.monto}
Plazo: ${solicitud.plazoMeses} meses
Visita: ${fechaStr} ${horaStr} (America/Lima)

Por favor confirmar la cita. Gracias.`;

    return mensaje;
  }

  enviarPorWhatsApp(solicitud: Solicitud): void {
    const mensaje = this.generarMensajeWhatsApp(solicitud);
    const telefono = solicitud.asesor.telefonoE164.replace('+', '');
    const mensajeCodificado = encodeURIComponent(mensaje);
    const url = `https://wa.me/${telefono}?text=${mensajeCodificado}`;
    
    window.open(url, '_blank');
  }
}