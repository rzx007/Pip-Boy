# Pip-Boy 3000

A modern, web-based recreation of the classic Fallout **Pip-Boy 3000** – complete with CRT effects, STAT/INV/DATA/MAP/RADIO tabs, system diagnostics, and a desktop shell via Tauri.

Built with [Better-Tech Stack](https://github.com/Anomalyco/create-better-stack), then customized into a Pip-Boy-style system monitor and utility app.

## 📋 Table of Contents

- [Overview](#pip-boy-ui-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Screens & Components](#screens--components)
- [Assets](#assets)
- [API Routes](#api-routes)

---

## Pip-Boy UI Overview

### Main Interface

- **CRT Screen**: Scanlines, vignette, flicker, green phosphor text and glow (`CrtScreen` component).
- **Tabs**: `STAT`, `INV`, `DATA`, `MAP`, `RADIO` in top navigation (see `apps/web/src/components/pipboy/PipBoyLayout.tsx`).

### Screens

- **STAT**:
  - Vault Boy sprite (multiple states via sprite sheets in `public/pipboy/`).
  - Live system diagnostics via `/api/sysinfo` (CPU, memory, battery, OS, uptime).
  - HP/AP/Level bars and S.P.E.C.I.A.L style stats.

- **INV**:
  - Local task/inventory list implemented with Zustand + `localStorage`.
  - Weight/Value style fields and Pip-Boy-styled list UI.

- **DATA**:
  - System logs view.
  - Terminal hacking minigame inspired by Fallout terminals.
  - **AI Assistant**: Terminal-style chat interface powered by DeepSeek.
  - **Route planning**: 3 preset routes with animated SVG paths.

- **MAP**:
  - Interactive Mojave Wasteland map with 8 locations.
  - 3 preset routes with animated paths.
  - **New Vegas landmark**: Click to view landmark image.

- **RADIO**:
  - Local audio file player.
  - Web Audio API spectrum visualizer rendered in Pip-Boy green.

- **Authentication**:
  - RobCo Industries styled login/signup pages.
  - Email + password authentication.
  - Persistent sessions.

- **Boot & Screensaver**:
  - Vault-Tec style boot sequence on startup.
  - Idle "burn-in" screensaver with drifting amber glow.

---

## Tech Stack

### Core Framework

- **TypeScript** - For type safety and improved DX
- **Next.js 16.1.6** - Full-stack React framework (App Router)
- **React 19.2.3** - UI library

### Styling

- **TailwindCSS 4.1.10** - Utility-first CSS
- **PostCSS** - For Tailwind compilation

### UI Components

- **shadcn/ui** - Reusable UI components
- **lucide-react** - Icon library
- **Base UI** - Headless component primitives

### Animation

- **motion 12.34.0** - Production-ready animation library

### Map & Interactions

- **@panzoom/panzoom 4.6.1** - SVG pan and zoom library

### Authentication

- **Better-Auth** - Authentication solution
- **Email & Password**: Full auth flow

### Database

- **Drizzle ORM** - TypeScript-first ORM
- **SQLite/Turso** - Database engine

### AI Integration

- **@ai-sdk/deepseek 2.0.18** - AI SDK
- **@ai-sdk/react 3.0.3** - React hooks for AI
- **@ai-sdk/devtools 0.0.2** - AI development tools


### Audio

- **use-sound 5.0.0** - Sound effects
- **Web Audio API** - Spectrum visualization

---

## Features

### Core Functionality

✅ **Authentication System**

- RobCo Industries themed login/signup pages
- Email + password authentication
- Persistent sessions
- Protected routes (redirects unauthenticated users)
- CRT effects on auth pages

✅ **AI Chat Assistant**

- Terminal-style chat interface in DATA tab
- Powered by DeepSeek AI
- Vault-Tec/Robco themed responses
- SessionStorage for chat history (persists across page reloads)
- Streaming responses with natural scrolling

✅ **Interactive Map System**

- Mojave Wasteland map with 8 key locations
- 3 preset routes with animated SVG paths
- Pan and zoom support (drag & wheel)
- New Vegas landmark with popup modal
- Route information panel (distance, time, difficulty)
- Click locations to view details
- Animated path markers (looping dots)

✅ **Terminal Hacking Minigame**

- Word-guessing minigame inspired by Fallout terminals
- ROBCO TERMLINK PROTOCOL branding
- 4 attempts to crack password

✅ **Live System Diagnostics**

- CPU usage
- Memory usage
- Battery status
- Operating system info
- Uptime statistics

✅ **Audio Player**

- Local file upload support
- Play/pause controls
- Real-time spectrum visualization
- Pip-Boy green themed visualizer

✅ **Inventory Management**

- Add/remove items
- Weight/Value fields
- Pip-Boy styled list UI
- LocalStorage persistence

✅ **Radio Player**

- - Preset radio stations
- - Volume control
- Spectrum visualizer

### Visual Effects

✅ **CRT Screen Effects**

- Scanlines overlay
- Vignette (dark corners)
- - Screen flicker effect
  - Green phosphor glow on all text
  - Text shadow for glow effect

✅ **Boot Sequence**

- Vault-Tec style boot animation on startup
- ROBCO INDUSTRIES branding
- System initialization messages
  - Progress indicators

✅ **Screensaver**

- Idle "burn-in" screensaver
- Drifting amber glow effect
- Prevents phosphor burn-in on static screens

✅ **Vault Boy Sprites**

- Multiple states: Food, Happiness, Ok
- Animated sprite sheets
- React state-driven animations

### Pip-Boy Styling

✅ **Color Scheme**

- Primary: `#18FF62` (Pip-Boy green)
- Dim: `#10A83E` (Pip-Boy green dim)
- Background: `#001A00` (Pip-Boy background)
- Accent: `#FFB642` (Pip-Boy amber)
- Warning: `#FF4136` (Pip-Boy red)

✅ **Typography**

- Roboto Mono (monospace font)
- Uppercase labels and headers
- Terminal-style spacing and alignment

✅ **Sound Effects**

- Click, hover, tab, confirm, error sounds
- Context-aware audio feedback

---

## Project Structure

```
Pip-Boy/
├── apps/
│   └── web/                    # Next.js fullstack application
│       ├── src/
│       │   ├── app/
│       │   │   ├── (pipboy)/      # Main Pip-Boy layout
│       │   │   │   ├── layout.tsx
│       │   │   │   ├── stat/page.tsx
│       │   │   │   ├── inv/page.tsx
│       │   │   │   ├── data/page.tsx
│       │   │   │   │   ├── map/page.tsx
│       │   │   │   │   └── radio/page.tsx
│       │   │   ├── login/         # Authentication pages
│       │   │   │   └── forgot-password/page.tsx
│       │   │   ├── dashboard/page.tsx
│       │   │   ├── api/
│       │   │   │   │   ├── ai/route.ts      # DeepSeek AI API
│       │   │   │   │   └── sysinfo/route.ts  # System diagnostics
│       │   │   └── components/
│       │   │       ├── pipboy/        # Pip-Boy styled components (24 components)
│       │   │       │   ├── ui/            # shadcn/ui components
│       │   │       └── lib/
│       │   ├── public/
│       │   │   ├── pipboy/          # Pip-Boy assets (Vault Boy sprites, images)
│       │   │   │   ├── new-vegas.webp  # New Vegas landmark image
│       │   │   └── favicon/
├── packages/
│   ├── auth/                   # Authentication configuration & logic
│   ├── db/                     # Database schema & queries
│   ├── env/                    # Environment variables configuration
│   └── config/                 # Shared configuration
└── local.db                  # SQLite database
```

---

## Getting Started

**Prerequisites:** Node.js 18+, pnpm

**One-time setup:**

```bash
git clone <repository-url>
cd Pip-Boy
pnpm install
cp apps/web/.env.example apps/web/.env   # then edit .env
pnpm db:push
pnpm db:generate
pnpm dev
```

App runs at [http://localhost:3001](http://localhost:3001).

**Environment variables** (in `apps/web/.env`): `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `CORS_ORIGIN`, `DEEPSEEK_API_KEY`. See `apps/web/.env.example` for full list.

**Scripts:**

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` / `pnpm start` | Build / run production |
| `pnpm check-types` | TypeScript check |
| `pnpm db:push` | Push schema to DB |
| `pnpm db:generate` | Generate DB types |
| `pnpm db:migrate` | Run migrations |
| `pnpm db:studio` | Open Drizzle Studio |
| `pnpm dlx shadcn@latest add <component>` | Add shadcn component |

---

## Screens & Components

### Main Layout

- **`PipBoyLayout.tsx`** - Main Pip-Boy frame with navigation and status bar
  - Top tab navigation (STAT, INV, DATA, MAP, RADIO)
  - Bottom status bar with HP/AP/Level
  - CRT screen wrapper
  - Boot sequence and screensaver integration

- **`CrtScreen.tsx`** - CRT visual effects overlay
  - Scanlines, vignette, flicker, text glow

### Authentication Components

- **`PipSignInForm.tsx`** - Login form with RobCo Industries styling
- **PipSignUpForm.tsx`** - Registration form with password strength indicator
- **PipCheckbox.tsx`** - Terminal-style checkbox component
- **`PipImageModal.tsx`** - Landmark image modal with CRT effects

### Map Components

- **`PipMap.tsx`** - Interactive SVG map with pan/zoom
- **`MapLocationMarker.tsx`** - Standard location markers
- **`MapTargetMarker.tsx`** - New Vegas landmark with pulse animation
- **`MapRoutePath.tsx`** - Animated SVG route paths
- **`MapControls.tsx`** - Route selector with difficulty indicator
- **`MapLocationDetails.tsx`** - Location information panel

### Data Components

- **`TerminalChat.tsx`** - AI chat interface
  - Terminal-style message display
  - SessionStorage for chat history
  - Natural streaming responses

- **`TerminalHacker.tsx`** - Word guessing minigame
  - ROBCO TERMLINK PROTOCOL branding
  - 4 attempts, password strength feedback

### Other Components

- **`PipButton.tsx`** - Pip-Boy styled button
- **`PipProgressBar.tsx`** - Progress bar with Pip-Boy styling
- **`RadioPlayer.tsx`** - Audio player with spectrum visualizer
- **`BootSequence.tsx`** - Startup animation
- **`BurnInSaver.tsx`** - Idle screensaver
- **`VaultBoySprite.tsx`** - Animated Vault Boy sprite
- **`PageTransition.tsx`** - Page transition animations

### UI Components

- **Header**
- **ModeToggle**
- **Loader**
- **UserMenu**
- **Button** (shadcn/ui)
- **Input** (shadcn/ui)
- **Card** (shadcn/ui)
- **Checkbox** (shadcn/ui)
- **Dropdown Menu** (shadcn/ui)
- **Skeleton** (shadcn/ui)

### Sound Effects

- **`pipboy-sounds.ts`** - Pip-Boy sound effect utilities
  - Click, hover, tab, confirm, error sounds
  - Web Audio API integration

---

## Assets

### Image Assets

- **`public/pipboy/`** - Vault Boy sprite sheets
  - `VaultBoy_AnimationsFoodLow.png` (655KB)
  - `VaultBoy_AnimationsHappynessLow.png` (478KB)
  - `VaultBoy_AnimationsOk.png` (432KB)

- **`public/new-vegas.webp`** - New Vegas landmark image
  - Pip-Boy styled presentation
- Retro-futuristic aesthetic

### Audio Assets

- Default radio station files (in `public/`)
- Sound effect audio files (in `public/`)

---

## API Routes

### `/api/ai`

- **POST** - Chat with DeepSeek AI
- Vault-Tec themed system prompt
- Streaming responses
- Session-based conversation context

### `/api/sysinfo`

- **GET** - System diagnostics
- CPU, memory, battery, OS, uptime information
- Live system monitoring via `systeminformation` package

### `/api/auth/[...all]`

- **Better-Auth** authentication endpoints
- Sign in, sign up, sign out
- Session management

---

## Troubleshooting

### Common Issues

**Database connection errors**

```bash
# Ensure database is initialized
pnpm db:push
pnpm db:generate
```

**Authentication not working**

```bash
# Check environment variables
echo $DEEPSEEK_API_KEY

# Verify Better-Auth configuration
pnpm db:studio
```

**Build errors**

```bash
# Clear cache and rebuild
rm -rf .turbo
pnpm build
```

**Map not loading**

```bash
# Check browser console for panzoom errors
# Verify image assets exist
ls apps/web/public/
```

---

## Design Philosophy

This project aims to faithfully recreate the **Pip-Boy 3000** experience while using modern web technologies:

1. **Authentic Aesthetics**: Green phosphor display, scanlines, flicker effects, monospace fonts
2. **Responsive Design**: Works on desktop and mobile (with touch support)
3. **Performance**: Optimized builds with Next.js 16 and Turbopack
4. **Type Safety**: Full TypeScript for maintainability
5. **Progressive Enhancement**: Modular architecture for easy feature additions

---

## Contributing

This is a personal project. Feel free to fork and customize for your own Pip-Boy experience!

---

## License

MIT

---

## Acknowledgments

- **Fallout** - Original Pip-Boy 3000 interface and design
- **Better-Tech Stack** - Project foundation
- **@panzoom/panzoom** - Map pan and zoom library
- **@ai-sdk/deepseek** - AI integration
- **motion** - Animation library
- **shadcn/ui** - UI components
- **lucide-react** - Icon library
- **Drizzle ORM** - Database toolkit
- **Better-Auth** - Authentication solution

Built with ❤️ for the Fallout community.
