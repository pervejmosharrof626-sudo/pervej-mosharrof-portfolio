# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Portfolio app (`artifacts/portfolio`)

Premium light-theme single-page portfolio site for Pervej Mosharrof (Google Ads Specialist).
Stack: React + Vite, Tailwind v4, shadcn/ui, framer-motion, wouter, react-hook-form/zod, lucide-react.
Pages: Home, Services, Free Audit, About, Case Studies, Contact. No emojis. Google Ads color palette accents.

## Lead capture (contact + free audit forms)

- Contracts: `POST /api/leads/contact` and `POST /api/leads/audit` defined in `lib/api-spec/openapi.yaml`.
- Server: `artifacts/api-server/src/routes/leads.ts` validates with generated Zod schemas and sends email via Resend.
- Email helper: `artifacts/api-server/src/lib/email.ts` uses `RESEND_API_KEY` secret. Sends FROM `onboarding@resend.dev` (Resend default — no domain verification needed) TO `pervejmosharrof626@gmail.com`, with `replyTo` set to the visitor's email.
- Frontend: `Contact.tsx` and `FreeAudit.tsx` use `useSubmitContact` / `useSubmitAudit` hooks from `@workspace/api-client-react`.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
