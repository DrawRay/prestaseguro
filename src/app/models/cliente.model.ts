export interface Cliente {
  tipo: 'DNI' | 'RUC';
  documento: string;
  nombre: string;
}