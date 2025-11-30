# Boilerplate Express + TypeScript

Proyecto base para APIs con Express, TypeScript, validación con Zod y manejo de errores consistente.

## Características

- Validación de entrada con `Zod` vía middleware `validate`.
- Manejo de errores uniforme con `AppError` y `errorHandler`.
- Envoltorio `asyncHandler` para propagar errores en controladores asíncronos.
- Endpoints de disponibilidad de habitaciones y creación de reservas.
- Configuración de base de datos MySQL (TypeORM inicializado, sin entidades aún).

## Requisitos

- `Node.js` 18+
- MySQL accesible (local o remoto)

## Instalación y ejecución

- Instalar dependencias: `npm install`
- Desarrollo: `npm run dev`
- Compilar: `npm run build`
- Producción: `npm run start`

## Variables de entorno

- `PORT` (por defecto `3000`)
- `DB_HOST` (por defecto `localhost`)
- `DB_PORT` (por defecto `3306`)
- `DB_USER` (por defecto `root`)
- `DB_PASSWORD` (por defecto vacío)
- `DB_NAME`

## Arquitectura

- `src/app.ts`: configuración de Express y middlewares.
- `src/server.ts`: arranque del servidor y DB.
- `src/routes/*`: rutas HTTP.
- `src/controllers/*`: coordinan entrada/salida HTTP.
- `src/services/*`: lógica de negocio.
- `src/schemas/*`: esquemas Zod.
- `src/middlewares/*`: `validate` y `errorHandler`.
- `src/utils/asyncHandler.ts`: envoltorio para controladores async.
- `src/errors/AppError.ts`: error de aplicación tipado.
- `src/db/*`: inicialización de TypeORM y creación de la BD si no existe.
