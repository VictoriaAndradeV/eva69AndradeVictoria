export interface Reserva {
  codigo: string;
  huesped: string;
  alojamiento: string;
  noches: number;
  tarifa_noche: number;
  total: number;
  codigo_confirmacion: string;
}

export type DatosReserva = Omit<Reserva, 'total' | 'codigo_confirmacion'>;
