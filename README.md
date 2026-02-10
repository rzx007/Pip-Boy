# Pip-Boy

A modern, web-based recreation of the classic Fallout **Pip-Boy 3000** – complete with CRT effects, STAT/INV/DATA/MAP/RADIO tabs, system diagnostics, and a desktop shell via Tauri.

This project was bootstrapped with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), then customized into a Pip-Boy-style system monitor and utility app.

## Pip-Boy UI Overview

- **CRT Screen**: Scanlines, vignette, flicker, green phosphor text, and glow (`CrtScreen` component).
- **Tabs**: `STAT`, `INV`, `DATA`, `MAP`, `RADIO` in the top navigation (see `apps/web/src/components/pipboy/PipBoyLayout.tsx`).
- **STAT**:
  - Vault Boy sprite (multiple states via sprite sheets in `public/pipboy/`).
  - Live system diagnostics via `/api/sysinfo` (CPU, memory, battery, OS, uptime).
  - HP/AP/Level bars and S.P.E.C.I.A.L. style stats.
- **INV**:
  - Local task/inventory list implemented with Zustand + `localStorage`.
  - Weight/Value style fields and Pip-Boy-styled list UI.
- **DATA**:
  - System logs view.
  - Terminal hacking minigame inspired by Fallout terminals.
- **RADIO**:
  - Local audio file player.
  - Web Audio API spectrum visualizer rendered in Pip-Boy green.
- **MAP**:
  - Placeholder Pip-Boy map view and markers ready for integration.
- **Boot & Screensaver**:
  - Vault-Tec style boot sequence on startup.
  - Idle “burn-in” screensaver with drifting amber glow.

## Tech Stack

- **TypeScript** - For type safety and improved developer experience
- **Next.js** - Full-stack React framework (App Router)
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **shadcn/ui** - Reusable UI components, restyled to match Pip-Boy
- **Drizzle** - TypeScript-first ORM
- **SQLite/Turso** - Database engine
- **Authentication** - Better-Auth
- **PWA** - Progressive Web App support
- **Tauri** - Build native desktop applications
- **Turborepo** - Optimized monorepo build system

## Getting Started

First, install the dependencies:

```bash
pnpm install
```

## Database Setup

This project uses SQLite with Drizzle ORM.

1. Start the local SQLite database (optional):

```bash
pnpm run db:local
```

2. Update your `.env` file in the `apps/web` directory with the appropriate connection details if needed.

3. Apply the schema to your database:

```bash
pnpm run db:push
```

Then, run the development server:

```bash
pnpm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the fullstack application.

## Project Structure

```
Pip-Boy/
├── apps/
│   └── web/         # Fullstack application (Next.js)
├── packages/
│   ├── auth/        # Authentication configuration & logic
│   └── db/          # Database schema & queries
```

## Available Scripts

- `pnpm run dev`: Start all applications in development mode
- `pnpm run build`: Build all applications
- `pnpm run check-types`: Check TypeScript types across all apps
- `pnpm run db:push`: Push schema changes to database
- `pnpm run db:generate`: Generate database client/types
- `pnpm run db:migrate`: Run database migrations
- `pnpm run db:studio`: Open database studio UI
- `pnpm run db:local`: Start the local SQLite database
- `cd apps/web && pnpm run generate-pwa-assets`: Generate PWA assets
- `cd apps/web && pnpm run desktop:dev`: Start Tauri desktop app in development
- `cd apps/web && pnpm run desktop:build`: Build Tauri desktop app
