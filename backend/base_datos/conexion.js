const { join } = require('node:path');
const BaseDatos = require('better-sqlite3');

const baseDatos = new BaseDatos(join(__dirname, 'reservas.sqlite'));

baseDatos.exec(`
  CREATE TABLE IF NOT EXISTS reservas (
    codigo TEXT PRIMARY KEY NOT NULL,
    huesped TEXT NOT NULL,
    alojamiento TEXT NOT NULL,
    noches INTEGER NOT NULL CHECK (noches > 0),
    tarifa_noche REAL NOT NULL CHECK (tarifa_noche >= 0),
    total REAL NOT NULL CHECK (total >= 0),
    codigo_confirmacion TEXT NOT NULL
  ) STRICT;
`);

module.exports = baseDatos;
