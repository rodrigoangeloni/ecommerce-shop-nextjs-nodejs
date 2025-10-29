# Singitronic — Tienda electrónica con panel admin (Instrucciones en español)

Este repositorio contiene una tienda eCommerce construida con Next.js (frontend) y Node.js/Express (backend) usando Prisma + MySQL para persistencia. Este archivo resume los pasos mínimos para poner el proyecto en marcha localmente y notas útiles en español.

## Estructura clave
- `app/` — frontend (Next.js, app-router, TypeScript).
- `components/` — componentes React reutilizables.
- `server/` — backend Express, controladores y utilidades.
- `prisma/` — esquema Prisma y migraciones.
- `server/utills/insertDemoData.js` — script que inserta merchants, categorías y productos demo.

## Requisitos
- Node.js (versión 18+ recomendada)
- npm
- MySQL (servidor local accesible)
- Opcional: HeidiSQL / MySQL Workbench para gestión visual de BD

## Configuración rápida (PowerShell)
1. Copia los ejemplos de entorno y edítalos:

```pwsh
Copy-Item .env.example .env
Copy-Item server/.env.example server/.env
code .env
code server/.env
```

Rellena `DATABASE_URL` con tus credenciales MySQL. Ejemplo:

```
DATABASE_URL="mysql://root:ascent@127.0.0.1:3306/singitronic_nextjs?sslmode=disabled"
```

2. Instala dependencias (raíz y backend):

```pwsh
npm install
cd server
npm install
cd ..
```

3. Crear base de datos (si no existe). Puedes usar el cliente `mysql` o la utilidad incluida:

```pwsh
# opción rápida con script (usa server/.env)
cd server
node scripts/create_db.js
```

4. Generar Prisma Client y aplicar esquema:

```pwsh
cd server
npx prisma generate --schema=./prisma/schema.prisma
# aplicar esquema (crea tablas sin usar migraciones si lo prefieres)
npx prisma db push --schema=./prisma/schema.prisma
# o para migraciones interactivas
npx prisma migrate dev --schema=./prisma/schema.prisma --name init
```

5. Insertar datos demo:

```pwsh
cd server
node utills/insertDemoData.js
```

6. Arrancar el backend (puerto por defecto 3001):

```pwsh
cd server
node app.js
```

7. Arrancar el frontend (Next.js) en otra terminal (puerto 3000):

```pwsh
# en la raíz del proyecto
npm run dev
```

Abre http://localhost:3000 en tu navegador. La API backend disponible en http://localhost:3001.

## Crear cuenta de administrador
Hay dos métodos rápidos:

- Crear admin directo (recomendado para pruebas):

```pwsh
cd server
node createAdminUser.js admin@example.com MiPassSeguro123
```

El script imprimirá las credenciales y guardará un usuario con `role: "admin"`.

- O registrar un usuario desde la UI y promoverlo:
  1. Regístrate en http://localhost:3000/register
  2. Promociona con: `node makeUserAdmin.js user@example.com`

Para listar usuarios: `node listUsers.js`.

## Endpoints útiles
- Health: `GET /health` → ejemplo: http://localhost:3001/health
- Productos: `GET /api/products`
- Autenticación (NextAuth): `POST/GET /api/auth/*` (la UI ya integra login/register)

## Notas de desarrollo y convenciones
- Estado global: usa `zustand` (ver `app/_zustand/`).
- Lógica server-side: `server/controllers/` y rutas en `server/routes/`.
- Bulk upload: plantillas CSV en la raíz (`product.csv`, `bulk-upload-template-blank.csv`) y componente `components/BulkUploadHistory.tsx`.
- Logging: `server/logs/` (winston). Rate limiting y request logging están habilitados por defecto en `server/app.js`.

## Seguridad y buenas prácticas
- No subas archivos `.env` con credenciales reales al repositorio (usa `.env.example`).
- Usa contraseñas fuertes para cuentas reales.
- En producción configura TLS/SSL y variables seguras.

## Troubleshooting rápido
- Error de conexión a MySQL: revisa que el servicio MySQL está activo y `DATABASE_URL` es correcto.
- Error Prisma/Client: ejecutar `npx prisma generate` y revisar versiones de `prisma` y `@prisma/client`.
- Problemas de CORS: `server/app.js` permite `http://localhost:3000` y `http://localhost:3001` por defecto; añade orígenes en `.env` si los usas.

## Recursos y siguientes pasos
- Para pruebas E2E añade usuarios de prueba con `createAdminUser.js` o `insertDemoData.js`.
- Si quieres que liste los endpoints disponibles o agregue pruebas automatizadas, dímelo y lo agrego.

---
Si quieres, traduzco más secciones del README original o añado ejemplos de llamadas curl/postman para endpoints específicos.
