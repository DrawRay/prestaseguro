export interface Solicitud {
  id: string;
  cliente: {
    tipo: 'DNI' | 'RUC';
    documento: string;
    nombre: string;
  };
  direccion: string;
  whatsapp: string;
  monto: number;
  plazoMeses: number;
  asesor: {
    nombre: string;
    telefonoE164: string;
  };
  visitaISO: string;
  creadoISO: string;
  estado: string; // Estado personalizado: Pendiente, Aprobado, Rechazado
}

export interface Asesor {
  nombre: string;
  telefonoE164: string;
}