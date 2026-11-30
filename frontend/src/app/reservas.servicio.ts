import { Injectable } from '@angular/core';
import { DatosReserva, Reserva } from './reserva';

@Injectable({ providedIn: 'root' })
export class ReservasServicio {
  private readonly url = 'http://localhost:3000/reservas';

  async listar(): Promise<Reserva[]> {
    const respuesta = await fetch(this.url);
    await this.verificarRespuesta(respuesta);
    return respuesta.json();
  }

  async registrar(datos: DatosReserva): Promise<Reserva> {
    const respuesta = await fetch(this.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    await this.verificarRespuesta(respuesta);
    return respuesta.json();
  }

  private async verificarRespuesta(respuesta: Response): Promise<void> {
    if (!respuesta.ok) {
      const datos = await respuesta.json().catch(() => null);
      throw new Error(datos?.error || 'El servidor rechazó la solicitud.');
    }
  }
}
