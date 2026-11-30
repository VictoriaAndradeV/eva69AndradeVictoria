const express = require('express');
const servicio = require('../servicios/reservas');

const rutas = express.Router();

function listarReservas(peticion, respuesta) {
  try {
    respuesta.status(200).json(servicio.listarReservas());
  } catch (error) {
    respuesta.status(500).json({ error: 'No se pudieron consultar las reservas.' });
  }
}

function registrarReserva(peticion, respuesta) {
  try {
    const resultado = servicio.registrarReserva(peticion.body);
    if (resultado.error) {
      const estado = resultado.duplicado ? 409 : 400;
      return respuesta.status(estado).json({ error: resultado.error });
    }
    respuesta.status(201).json(resultado.reserva);
  } catch (error) {
    respuesta.status(500).json({ error: 'No se pudo registrar la reserva.' });
  }
}

rutas.get('/', listarReservas);
rutas.post('/', registrarReserva);

module.exports = rutas;
