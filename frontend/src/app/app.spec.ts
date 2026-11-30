import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { App } from './app';

describe('App', () => {
  const solicitud = vi.fn<typeof fetch>();

  beforeEach(async () => {
    solicitud.mockReset();
    solicitud.mockResolvedValue(Response.json([]));
    vi.stubGlobal('fetch', solicitud);

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  afterEach(() => vi.unstubAllGlobals());

  it('registra, vuelve a consultar el listado y advierte solo cuando el total supera USD 500', async () => {
    const datos = {
      codigo: 'ABC-001',
      huesped: 'Ana',
      alojamiento: 'Hostal Centro',
      noches: 2,
      tarifa_noche: 250,
    };
    const primeraReserva = { ...datos, total: 500, codigo_confirmacion: 'ABC32' };
    const segundaReserva = {
      ...primeraReserva,
      codigo: 'DEF-002',
      tarifa_noche: 250.01,
      total: 500.02,
      codigo_confirmacion: 'DEF32',
    };
    solicitud
      .mockResolvedValueOnce(Response.json([]))
      .mockResolvedValueOnce(Response.json(primeraReserva, { status: 201 }))
      .mockResolvedValueOnce(Response.json([primeraReserva, segundaReserva]));

    const prueba = TestBed.createComponent(App);
    await prueba.whenStable();
    const pagina: HTMLElement = prueba.nativeElement;
    const formulario = pagina.querySelector('form')!;
    const campos = formulario.querySelectorAll('input');
    const valores = ['ABC-001', 'Ana', 'Hostal Centro', '2', '250'];
    campos.forEach((campo, indice) => {
      campo.value = valores[indice];
      campo.dispatchEvent(new Event('input', { bubbles: true }));
    });
    formulario.requestSubmit();
    await prueba.whenStable();

    const url = 'http://localhost:3000/reservas';
    expect(solicitud).toHaveBeenNthCalledWith(1, url);
    expect(solicitud).toHaveBeenNthCalledWith(2, url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    });
    expect(solicitud).toHaveBeenNthCalledWith(3, url);
    expect([...campos].map((campo) => campo.value)).toEqual(['', '', '', '', '']);
    expect(pagina.querySelector('[role="status"]')?.textContent).toContain('Reserva registrada');

    const filas = pagina.querySelectorAll('tbody tr');
    expect(filas[0].textContent).toContain('ABC32');
    expect(filas[0].classList.contains('advertencia')).toBe(false);
    expect(filas[1].classList.contains('advertencia')).toBe(true);
    expect(filas[1].textContent).toContain('⚠ Advertencia: reserva superior a USD 500');
  });
});
