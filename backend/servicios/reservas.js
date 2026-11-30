const repositorio = require('../repositorios/reservas');

function listarReservas() {
  return repositorio.listarReservas();
}

function registrarReserva(datos) {
  let {codigo, huesped, alojamiento} = datos ?? {};

  if (typeof codigo !== 'string' || !codigo.trim() ||
    typeof huesped !== 'string' || !huesped.trim() ||
    typeof alojamiento !== 'string' || !alojamiento.trim()) {

    return { error: 'Código, huésped y alojamiento son campos obligatorios' };
  }

  codigo = codigo_confirmacion.trim();
  huesped = huesped.trim();
  alojamiento = alojamiento.trim();

  const { noches, tarifa_noche } = datos;

  if (codigo[3] !== '-') {
    return { error: 'El código debe tener un guion en la cuarta posición' };
  }

  if (!Number.isSafeInteger(noches) || noches <= 0) {
    return { error: 'Las noches deben ser un número entero positivo' };
  }

  if (!Number.isFinite(tarifa_noche) || tarifa_noche < 0) {
    return { error: 'La tarifa por noche debe ser un número mayor o igual a cero' };
  }

  let total = noches * tarifa_noche;
  if (noches > 7) {
    total *= 0.9;
  }

  if (/^[aeiouáéíóúü]/i.test(alojamiento)) {
    total -= 20;
  }

  if (!Number.isFinite(total)) {
    return { error: 'El total de la reserva supera el rango permitido' };
  }

  total = Math.max(0, total);

  if (total >= 0.005 && total < Number.MAX_SAFE_INTEGER / 100) {
    //desplazamos el decimal para evitar errores como redondear 10.075 a 10.07
    total = Math.round(Number(`${total}e2`)) / 100;

  } else {
    total = Number(total.toFixed(2));
  }

  const codigo_confirmacion = codigo.slice(0, 3) + huesped.length + (noches % 10);

  const reserva = repositorio.insertarReserva({
    codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion,
  });
  
  if (!reserva) {
    return { error: 'Ya existe una reserva con ese código.', duplicado: true };
  }
  return { reserva };
}

module.exports = { listarReservas, registrarReserva };
