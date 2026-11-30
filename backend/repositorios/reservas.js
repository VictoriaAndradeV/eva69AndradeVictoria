const baseDatos = require('../base_datos/conexion');

const consultaTodas = baseDatos.prepare('SELECT * FROM reservas');
const insercion = baseDatos.prepare(`
  INSERT INTO reservas (codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion)
  VALUES (@codigo, @huesped, @alojamiento, @noches, @tarifa_noche, @total, @codigo_confirmacion)
  ON CONFLICT (codigo) DO NOTHING
  RETURNING *
`);

function listarReservas() {
  return consultaTodas.all();
}

function insertarReserva(reserva) {
  return insercion.get(reserva);
}

module.exports = 
{listarReservas, 
insertarReserva};
