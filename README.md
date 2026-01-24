# Club Deportivo y Cultural Halcones - MVP

## Stack propuesto (final)
- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS.
- **Backend/Auth/DB/Storage**: Supabase (Postgres, Auth, Storage, RLS).
- **Panel Admin**: dentro del mismo proyecto, rutas protegidas por rol.
- **Exportaciones**: CSV (incluido) y PDF como mejora futura.

> Se eligió Supabase por su integración rápida con Next.js, soporte nativo de RLS y almacenamiento para comprobantes.

## Objetivo del MVP
Centralizar inscripción/reinscripción anual, control de pagos (transferencia y efectivo), gestión de disciplinas/grupos, asistencia y comunicados, con reportes básicos en RD$.

## Estructura
```
.
├── db/migrations/001_init.sql
├── supabase/seed.sql
├── src/app
│   ├── page.tsx
│   ├── login/page.tsx
│   └── dashboard
│       ├── admin
│       ├── coach
│       └── guardian
├── src/components
└── src/lib
```

## Variables de entorno
Crear un archivo `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Setup local
1. Instala dependencias:
   ```bash
   npm install
   ```
   > Nota: el repo incluye un `.npmrc` con un registry alternativo (`registry.npmmirror.com`) para evitar bloqueos
   > de acceso a `registry.npmjs.org`. Si en tu entorno no aplica, ajusta o elimina ese archivo.
2. Corre el proyecto:
   ```bash
   npm run dev
   ```

## Base de datos (Supabase)
1. Crea un proyecto en Supabase.
2. Ejecuta la migración `db/migrations/001_init.sql`.
3. Ejecuta el seed `supabase/seed.sql` (opcional para datos demo).
4. Crea un usuario admin en Supabase Auth (email + contraseña).
5. Sustituye el UUID del admin en `supabase/seed.sql` o inserta manualmente en `profiles`:
   ```sql
   insert into profiles (id, full_name, role)
   values ('<uuid-admin>', 'Admin Halcones', 'ADMIN');
   ```

## Roles
- **ADMIN**: CRUD disciplinas, categorías, grupos, cargos, pagos, reportes y comunicados.
- **COACH**: ve grupos asignados y pasa asistencia.
- **GUARDIAN**: gestiona atletas, reinscripción y pagos.

## Módulos implementados (A-F)
- **A) Auth + Roles**: rutas protegidas por middleware + roles (`src/lib/auth.ts`).
- **B) Modelo de datos + migraciones**: enums, tablas, índices y RLS (`db/migrations/001_init.sql`).
- **C) Inscripción/Reinscripción**: UI base en panel tutor y admin.
- **D) Pagos**: UI base para registrar pagos y validar transferencias.
- **E) Asistencia**: UI de sesión y asistencia por grupo.
- **F) Comunicados**: UI para crear/visualizar comunicados segmentados.

## Exportación CSV
La utilidad base vive en `src/lib/csv.ts`. Conecta la data real desde Supabase para exportar reportes.

## Seguridad y RLS
RLS está habilitado en todas las tablas. Las políticas incluidas son **ejemplos** y deben ajustarse
según las reglas finales de negocio.

## Deploy
- Compatible con Vercel.
- Configura variables de entorno en el panel de Vercel.

## Next steps (Fase 2)
- Calendario avanzado por disciplina/grupo.
- Reportes PDF y envío automático por correo.
- QR para check-in de asistencia.
- Tienda/venta de uniformes.
- Panel financiero con conciliación bancaria.
- App móvil (React Native) para tutores.
