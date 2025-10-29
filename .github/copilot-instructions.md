## Propósito
Este documento contiene instrucciones concisas para agentes AI que trabajen en este repositorio: arquitectura de alto nivel, flujos de desarrollo y ejemplos concretos de archivos y comandos.

## Arquitectura (big picture)
- Frontend: Next.js (app router) en `app/` y componentes reutilizables en `components/`. Código en TypeScript.
- Backend: Node.js/Express en `server/` (archivos clave: `server/app.js`, `server/controllers/`, `server/utills/`). El frontend se comunica con el backend vía API usando la variable `NEXT_PUBLIC_API_BASE_URL` (por defecto `http://localhost:3001`).
- Persistencia: Prisma + MySQL. Esquema en `prisma/schema.prisma`. Hay scripts Prisma en `package.json` y migrations en `prisma/migrations/`.
- Datos y utilidades administrativas: archivos CSV y utilidades de carga en la raíz (por ejemplo `product.csv`, `bulk-upload-template-blank.csv`) y componentes de carga masiva en `components/BulkUploadHistory.tsx`.

## Flujo de desarrollo local (resumen rápido)
1. Crear `.env` en la raíz con las variables mostradas en `README.md` (principalmente `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `NEXT_PUBLIC_API_BASE_URL`).
2. Crear `.env` en `server/` con `DATABASE_URL` (el backend también lee su propio `.env`).
3. Instalar dependencias en root y en `server/`:

    npm install
    cd server
    npm install
    cd ..

4. Generar Prisma y ejecutar migraciones (desde `server/` según README):

    # en server/
    npx prisma migrate dev
    # o desde la raíz (scripts disponibles):
    npm run db:generate
    npm run db:push
    npm run db:studio

5. Insertar datos de ejemplo (según README):

    cd server/utills
    node insertDemoData.js

6. Arrancar backend y frontend (en terminales separados):

    # backend
    node server/app.js

    # frontend (en la raíz)
    npm run dev

Nota: `package.json` en la raíz define `dev`, `build`, `start` y scripts Prisma. El script `dev` ejecuta `prisma generate && next dev`.

## Convenciones y patrones del proyecto
- UI: diseño con Tailwind/Tailwind plugins y componentes en `components/` (ejemplos: `DashboardProductTable.tsx`, `Header.tsx`).
- Estado: usa `zustand` (ver `app/_zustand/`). Mantener separación entre estado UI y llamadas a API en `lib/api.ts`.
- Autenticación: `next-auth` en front; el backend tiene endpoints de usuario en `server/controllers/` y utilidades de administración (`server/createAdminUser.js`, `server/makeUserAdmin.js`).
- Carga masiva: hay plantillas CSV en la raíz y componentes para subir lotes. Usa estos archivos como referencia para validación de columnas.

## Integraciones y dependencias externas clave
- Next.js v15, NextAuth (`next-auth`) en frontend.
- Prisma ORM + `@prisma/client` y MySQL (DATABASE_URL en `.env`).
- Librerías UI: `flowbite-react`, `daisyui`, `react-slick`.

## Dónde buscar para tareas comunes
- Rutas frontend /SSR / páginas: `app/` (app-router). Para encontrar componentes, busca en `components/`.
- Endpoints backend y lógica: `server/controllers/`, `server/app.js` (punto de entrada).
- Schema DB: `prisma/schema.prisma` y `prisma/migrations/`.
- Insertar/limpiar datos demo: `server/utills/insertDemoData.js`.

## Ejemplos concretos (qué modificar y dónde)
- Añadir una API nueva consumida por frontend: crear endpoint en `server/controllers/`, exponerlo en `server/app.js`, y desde frontend consumir `process.env.NEXT_PUBLIC_API_BASE_URL + '/tu-endpoint'` usando `lib/api.ts` o fetch.
- Añadir columna al modelo Prisma: editar `prisma/schema.prisma`, ejecutar `npx prisma migrate dev` en `server/`, luego actualizar `@prisma/client` (`prisma generate`).

## Recomendaciones para el agente
- Respeta el pattern: UI en `app/`/`components/`; negocio y persistencia en `server/` + `prisma/`.
- Antes de cambiar DB: verifica `prisma/schema.prisma` y las migraciones existentes en `prisma/migrations/`.
- Para cambios que afecten la API pública, actualiza simultáneamente cualquier llamada desde `app/` o `components/` y los tipos si aplica.
- Usa ejemplos reales: referencia `server/app.js`, `app/page.tsx` y `components/DashboardProductTable.tsx` cuando expliques cambios.

## Preguntas útiles para el humano
- ¿Deseas que use un puerto distinto para el backend? (actualmente README sugiere 3001)
- ¿Prefieres que genere migraciones automáticas o entregue instrucciones para revisarlas antes de aplicarlas?

---
Si quieres, integro o amplío secciones (p. ej. rutas API listadas, ejemplos de tests o reglas de lint) — dime qué prefieres que detalle a continuación.
