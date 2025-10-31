# iThreex — Instrucciones de uso

Este repositorio contiene una aplicación con backend (Node + Express + Prisma + TypeScript) y frontend (React + Vite + TypeScript). Aquí encontrarás instrucciones para instalar dependencias, ejecutar en entorno de desarrollo y ejecutar todo con Docker Compose.

## Requisitos

- Node.js (recomendado >= 18)
- pnpm (recomendado) — instala con `npm i -g pnpm` si no lo tienes
- Docker y Docker Compose (para la sección de contenedores)

## Estructura básica

- `/backend` - servidor Node/Express con Prisma
- `/frontend` - aplicación React + Vite
- `docker-compose.yml` - orquesta PostgreSQL, backend y frontend para desarrollo/entorno local

## Instalar dependencias

Opción A — usando el workspace (recomendado si quieres instalar todo a la vez):

```bash
# desde la raíz del repo
pnpm install
```

Opción B — instalar por separado (útil si necesitas solo backend o frontend):

```bash
# backend
cd backend
pnpm install

# frontend
cd ../frontend
pnpm install
```

## Backend — ejecutar en desarrollo

El backend usa TypeScript y tiene scripts en `backend/package.json`.

Comandos útiles (desde la carpeta `backend`):

```bash
# instalar deps (si no usaste pnpm install en la raíz)
pnpm install

# generar artefactos de prisma (client)
pnpm run prisma:generate

# aplicar migraciones de desarrollo (te pedirá confirmar/crear la BD en dev)
pnpm run prisma:migrate

# ejecutar en modo desarrollo (usa ts-node)
pnpm run dev

# compilar a JS y ejecutar (producción)
pnpm run build
pnpm run start

# comando para ejecución dentro de contenedor (según package.json)
pnpm run start:docker
```

### Uso de Prisma

**Nota importante**: Se debe ejecutar la migracion de las entidades a la base de datos con
pnpm prisma:migrate

Luego, para aplicar los cambios se debe ejecutar
`npx prisma db push`

Se puede utilizar prisma estudio como gestion con

`npx prisma studio`

```

o ajustar el script `dev` en `backend/package.json` a `ts-node src/index.ts`.

### Variables de entorno

El backend utiliza `dotenv`; crea un archivo `.env` dentro de `backend/` con al menos la cadena de conexión de la base de datos. Un ejemplo mínimo:

```

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/appdb?schema=public"
PORT=8000

````

Adapta `DATABASE_URL` según tu entorno (local o Docker). Cuando uses Docker Compose, la configuración en `docker-compose.yml` ya define `DATABASE_URL` apuntando al servicio `db`.

## Frontend — ejecutar en desarrollo

El frontend utiliza Vite.

Comandos (desde la carpeta `frontend`):

```bash
# instalar deps (si no usó el workspace)
pnpm install

# iniciar servidor de desarrollo
pnpm run dev

# construir para producción
pnpm run build

# vista previa del build
pnpm run preview
````

Si el frontend necesita conocer la URL del backend en desarrollo, revisa la variable `VITE_API_URL` (por ejemplo en `docker-compose.yml` está definida para uso con contenedores). Localmente puedes exportarla o crear `.env` en `frontend` con `VITE_API_URL=http://localhost:8000`.

## Ejecutar con Docker Compose

El repo incluye `docker-compose.yml` que levanta:

- `db` (Postgres)
- `backend` (construido desde `./backend`)
- `web` (frontend construido desde `./frontend`)

Comandos básicos (desde la raíz del repo):

```bash
# construir y levantar los servicios en segundo plano
docker compose up --build -d

# ver logs (por ejemplo del backend)
docker compose logs -f backend

# detener y eliminar contenedores
docker compose down
```

Notas:

- El `docker-compose.yml` expone el frontend en el puerto 5173 (mapeado a 80 en la imagen) y el backend en el puerto 8000.
- Si modificas código backend en desarrollo y usas el contenedor con volumen montado (la configuración actual monta `./backend:/app`), los cambios se verán reflejados, pero puede requerir reiniciar el proceso si no está configurado para recarga automática.

## Migraciones y Prisma

Para generar el cliente de Prisma y ejecutar migraciones:

```bash
cd backend
pnpm run prisma:generate
pnpm run prisma:migrate
```

Si trabajas con Docker Compose y quieres ejecutar migraciones desde el contenedor del backend, puedes hacerlo con:

```bash
docker compose run --rm backend pnpm run prisma:migrate
```

## Comandos rápidos resumen

- Instalar dependencias (workspace): `pnpm install`
- Backend dev: `cd backend && pnpm run dev`
- Frontend dev: `cd frontend && pnpm run dev`
- Levantar todo con Docker: `docker compose up --build -d`

## Resolución de problemas comunes

- Asegurarse de ejecutar el comando de Prisma para generar entidades y migraciones, y por ultimo hacer un push para aplicar los cambios a la base de datos.
- Si el frontend no llega al backend en contenedores:
  - Comprueba `VITE_API_URL` y que el backend esté en el puerto 8000.
 
## Insersion de Empleados

Se dejo un script `test.sql` para ejecutar en su dbms de preferencia para poder visualizar el Proyecto realizado
