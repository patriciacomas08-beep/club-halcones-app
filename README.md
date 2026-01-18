# Club Deportivo y Cultural Halcones (MVP)

Aplicación interna para registro de atletas y control de pagos individuales.

## Stack
- Next.js (App Router) + TypeScript
- Prisma + SQLite
- Tailwind CSS
- Autenticación con sesión y RBAC

## Configuración
1) Instalar dependencias:
```bash
npm install
```
2) Migraciones de base de datos:
```bash
npx prisma migrate dev
```
3) Seed con datos de ejemplo:
```bash
npx prisma db seed
```
4) Ejecutar en desarrollo:
```bash
npm run dev
```

## Credenciales de ejemplo (seed)
- ADMIN: `admin@halcones.local` / `Admin123!`
- TESORERÍA: `tesoreria@halcones.local` / `Tesoreria123!`
- ENTRENADOR: `entrenador@halcones.local` / `Entrenador123!`

## Reglas del club
- Inscripción: RD$500 (incluye carnet)
- Mensualidad: RD$500 por atleta por mes (YYYY-MM)
- Uniforme completo: RD$1400
- Chaqueta: RD$700

## Notas
- Fotos 2x2 se guardan en `/public/uploads`.
- La mensualidad tiene restricción única por atleta + periodo.
