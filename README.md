# eva69AndradeVictoria

## Hito 1 · Estructura y esquema local

### Backend

Desde la raíz del proyecto, ejecuta estos comandos en PowerShell.

```powershell
cd backend
npm.cmd ci
npm.cmd start
```

Express escucha en `http://localhost:3000`. Al arrancar, crea automáticamente
`backend/base_datos/reservas.sqlite` y la tabla `reservas` si aún no existen.
Puedes consultar el esquema ejecutando este comando en otra terminal, desde `backend`.

```powershell
node -e "const bd = require('./base_datos/conexion'); console.table(bd.pragma('table_info(reservas)')); bd.close();"
```

Las carpetas `controladores`, `servicios` y `repositorios` quedan preparadas para
los siguientes hitos.

### Frontend

En otra terminal, desde la raíz del proyecto, ejecuta estos comandos.

```powershell
cd frontend
npm.cmd ci
npm.cmd start
```

Abre `http://localhost:4200`. La página se muestra vacía en este hito.
Para comprobar el componente inicial, ejecuta `npm.cmd test -- --watch=false`
desde `frontend`.
