# SocialLive Conference API (MVP)

TypeScript Node.js backend for gamified conference networking.

- Express API under `/api`
- Prisma + PostgreSQL
- Redis for leaderboards/idempotency
- DO Spaces (S3) for media
- Supabase Auth via JWKS

## Getting Started

1. Copy `.env.example` to `.env` and set values.
2. Install deps and generate client:
   - `npm install`
   - `npm run prisma:generate`
3. Run migrations:
   - `npm run prisma:migrate`
4. Start dev:
   - `npm run dev`

## Deploy
Use `Dockerfile` and `app.yaml` with DigitalOcean App Platform.
