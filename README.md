# Mirleft Guest House 🏡

Site web de la maison d'hôtes Mirleft (Maroc) - Écotourisme.

## Stack
- **Frontend** : Next.js 16 + next-intl (FR/EN/ES/DE)
- **Backend** : NestJS 12
- **Database** : Supabase (PostgreSQL)
- **Photos** : Cloudinary

## Architecture
Monorepo pnpm :
- `apps/web/` → Frontend Next.js
- `apps/api/` → Backend NestJS
- `prisma/` → Schéma et seed

## Démarrage local
pnpm install
pnpm exec prisma db push
pnpm prisma db seed
pnpm dev

## Déploiement
- Frontend : Vercel
- Backend : Railway
- Database : Supabase
