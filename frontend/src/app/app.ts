import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Reserva } from './reserva';
import { ReservasServicio } from './reservas.servicio';

@Component({
  standalone: true,
  imports: [DecimalPipe, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly servicio = inject(ReservasServicio);

  codigo = '';
  huesped = '';
  alojamiento = '';
  noches: number | null = null;
  tarifaNoche: number | null = null;

  readonly reservas = signal<Reserva[]>([]);
  readonly cargando = signal(false);
  readonly registrando = signal(false);
  readonly mensaje = signal('');
  readonly mensajeError = signal('');

  ngOnInit(): void {
    void this.cargarReservas();
  }

  async registrarReserva(formulario: NgForm): Promise<void> {
    if (
      formulario.invalid ||
      this.cargando() ||
      this.registrando() ||
      this.noches === null ||
      this.tarifaNoche === null
    ) {
      return;
    }

    this.mensaje.set('');
    this.mensajeError.set('');
    this.registrando.set(true);

    try {
      await this.servicio.registrar({
        codigo: this.codigo,
        huesped: this.huesped,
        alojamiento: this.alojamiento,
        noches: this.noches,
        tarifa_noche: this.tarifaNoche,
      });

      formulario.resetForm({
        codigo: '',
        huesped: '',
        alojamiento: '',
        noches: null,
        tarifaNoche: null,
      });

      this.mensaje.set('Reserva registrada correctamente');
      await this.cargarReservas();

    } catch (error) {
      this.mensajeError.set(this.textoError(error, 'No se pudo registrar la reserva.'));
    } finally {
      this.registrando.set(false);
    }
  }

  private async cargarReservas(): Promise<void> {
    this.cargando.set(true);
    
    try {
      this.reservas.set(await this.servicio.listar());
    } catch (error) {
      this.mensajeError.set(this.textoError(error, 'No se pudieron cargar las reservas.'));
    } finally {
      this.cargando.set(false);
    }
  }

  private textoError(error: unknown, mensaje: string): string {
    return error instanceof Error && !(error instanceof TypeError) ? error.message : mensaje;
  }
}
