import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Cliente } from '../models/cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private clientes: Cliente[] = [
    // DNI (8 dígitos)
    { tipo: 'DNI', documento: '45127845', nombre: 'Juan Carlos Marquina Luna' },
    { tipo: 'DNI', documento: '73260158', nombre: 'María Fernanda Rojas Pérez' },
    { tipo: 'DNI', documento: '60894512', nombre: 'Diego Alejandro Santos Vargas' },
    { tipo: 'DNI', documento: '51279046', nombre: 'Lucía Valentina Gutiérrez León' },
    { tipo: 'DNI', documento: '40785319', nombre: 'Pedro Miguel Salazar Castro' },
    // RUC (11 dígitos)
    { tipo: 'RUC', documento: '20451278545', nombre: 'JUGUERÍA SAC' },
    { tipo: 'RUC', documento: '20607894512', nombre: 'TEXTILES ANDINOS EIRL' },
    { tipo: 'RUC', documento: '20512347890', nombre: 'FERRETERÍA EL NORTE SA' },
    { tipo: 'RUC', documento: '20123456789', nombre: 'PANIFICADORA LA MOLINA SAC' },
    { tipo: 'RUC', documento: '20654321987', nombre: 'SERVICIOS RÁPIDOS SRL' }
  ];

  getByDocumento(documento: string): Observable<Cliente | null> {
    const cliente = this.clientes.find(c => c.documento === documento);
    return of(cliente || null);
  }

  validateDocumento(tipo: 'DNI' | 'RUC', documento: string): boolean {
    if (tipo === 'DNI') {
      return /^\d{8}$/.test(documento);
    } else if (tipo === 'RUC') {
      return /^\d{11}$/.test(documento);
    }
    return false;
  }
}