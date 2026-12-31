<a id="top"></a>

<div align="center">

  <img src="public/favicon.svg" alt="Nebula Runner logo" width="80" height="80">

  <h1>Nebula Runner</h1>

  <p><strong>A browser-based endless space runner: dodge asteroids, collect orbs and survive the void</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15.5.31-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15.5.31">
    <img src="https://img.shields.io/badge/React-18.3.1-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 18.3.1">
    <img src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9.3">
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.19-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3.4.19">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/MuhammadTanveerAbbas/Nebula-Runner-Game?style=flat-square&color=10B981" alt="License"></a>
  </p>

  <p>
    <a href="https://nebula-space-runner.vercel.app/"><img src="https://img.shields.io/badge/Live_app-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live app"></a>
  </p>

  <a href="https://nebula-space-runner.vercel.app/"><img src="docs/images/og.png" alt="Nebula Runner: dodge asteroids, collect orbs, survive the void" width="100%"></a>

  <p>
    <a href="#features"><img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="14" height="14" alt=""> Features</a> ·
    <a href="#setup"><img src="https://api.iconify.design/lucide/rocket.svg?color=%2310B981" width="14" height="14" alt=""> Setup</a> ·
    <a href="#structure"><img src="https://api.iconify.design/lucide/folder-tree.svg?color=%233B82F6" width="14" height="14" alt=""> Structure</a> ·
    <a href="#case-study"><img src="https://api.iconify.design/lucide/book-open.svg?color=%23EC4899" width="14" height="14" alt=""> Case study</a>
  </p>

</div>

<a id="overview"></a>

## <img src="https://api.iconify.design/lucide/info.svg?color=%233B82F6" width="22" height="22" alt=""> Overview

**Problem:** most browser arcade games either need a download, a sign-up, or a heavy engine that stutters on phones.

**Solution:** Nebula Runner takes your mouse, finger or D-pad input, runs a canvas game loop with physics, power-ups and escalating difficulty, and returns a score you can beat on your next run.

> [!NOTE]
> Status: active development. Last verified on 2026-12-31 at version 0.1.0.

<a id="features"></a>

## <img src="https://api.iconify.design/lucide/sparkles.svg?color=%23F59E0B" width="22" height="22" alt=""> Features

| Feature | What you can do | What you get |
|---|---|---|
| <img src="https://api.iconify.design/lucide/move.svg?color=%2306B6D4" width="14" height="14" alt=""> **Physics controls** | Steer with mouse, WASD / arrow keys, touch drag, or docked D-pad | Smooth velocity and tilt instead of teleporting |
| <img src="https://api.iconify.design/lucide/gauge.svg?color=%23F97316" width="14" height="14" alt=""> **Four difficulty tiers** | Keep scoring | Easy to Medium at 100, Hard at 300, Insane at 600, each with new obstacles |
| <img src="https://api.iconify.design/lucide/flame.svg?color=%23EF4444" width="14" height="14" alt=""> **Combo multiplier** | Chain orb collections and dodges | Up to a 5× score multiplier |
| <img src="https://api.iconify.design/lucide/shield.svg?color=%2310B981" width="14" height="14" alt=""> **Power-ups** | Grab Shield, Slow Motion or Invincibility | One saved hit, half speed, or temporary invulnerability, with expiry warnings |
| <img src="https://api.iconify.design/lucide/hexagon.svg?color=%23F59E0B" width="14" height="14" alt=""> **Asteroid splits** | Skim an asteroid without hitting it | A 25% chance it fractures into two smaller ones at Medium and above |
| <img src="https://api.iconify.design/lucide/orbit.svg?color=%23EC4899" width="14" height="14" alt=""> **Black holes and lasers** | Survive longer | Gravity pull from score 20, sweeping laser beams at Hard and above |
| <img src="https://api.iconify.design/lucide/music.svg?color=%230EA5E9" width="14" height="14" alt=""> **Procedural audio** | Play | 12 synthesized Web Audio API sound effects, zero audio files and no harsh launch hum |
| <img src="https://api.iconify.design/lucide/trophy.svg?color=%23EAB308" width="14" height="14" alt=""> **Achievements** | Hit score and combo milestones | Unlocks saved in your browser |
| <img src="https://api.iconify.design/lucide/database.svg?color=%2314B8A6" width="14" height="14" alt=""> **Local persistence** | Come back later | High score, statistics, achievements, settings and storage consent kept in localStorage |

<a id="setup"></a>

## <img src="https://api.iconify.design/lucide/rocket.svg?color=%2310B981" width="22" height="22" alt=""> Setup

**You need:** Node.js 20 or newer, pnpm.

```bash
git clone https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game.git
cd Nebula-Runner-Game
pnpm install
pnpm dev
```

No environment variables are needed. `.env.example` only lists optional ones for deployment or analytics.

Open http://localhost:3000. You should see the Nebula Runner landing page with a **Launch game** button.

<details>
<summary><strong>All commands</strong></summary>

| Command | What it does |
|---|---|
| `pnpm dev` | Starts local development with Turbopack |
| `pnpm build` | Creates the production build |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint through Next.js |
| `pnpm typecheck` | Runs the TypeScript compiler with no emit |
| `pnpm test` | Runs the unit tests with Vitest |

</details>

<details>
<summary><strong>Troubleshooting</strong></summary>

| Problem | Cause | Fix |
|---|---|---|
| `ERR_PNPM_IGNORED_BUILDS` after `pnpm install` | pnpm 10+ does not run dependency build scripts until you allow them | Run `pnpm approve-builds`, or add the package to `allowBuilds` in `pnpm-workspace.yaml` |
| `sharp` fails to build | No prebuilt binary for your platform | Ignore it unless you use `next/image` optimization, which this app does not |

</details>

<a id="usage"></a>

## <img src="https://api.iconify.design/lucide/mouse-pointer-click.svg?color=%2306B6D4" width="22" height="22" alt=""> Usage

1. Open the live app or `pnpm dev`, then press **Launch game**.
2. Move the mouse, use **WASD** / **Arrow keys** (desktop), or drag a finger / hold the docked D-pad (mobile) to steer through the asteroid field.
3. Collect orbs and power-ups, dodge black holes and lasers, and press **P**, **Space** or **Escape** to pause.
4. When your ship is hit, you get your score, tier, rating and best run, and can play again.

<a id="architecture"></a>

## <img src="https://api.iconify.design/lucide/network.svg?color=%230EA5E9" width="22" height="22" alt=""> Architecture

```mermaid
flowchart LR
    U["User input: mouse, touch, D-pad, keys"] --> C["GameCanvas.tsx"]
    C --> E["useGameEngine.ts - refs for player, obstacles, particles"]
    E --> L["Canvas draw calls every frame"]
    E --> S["storage.ts - localStorage"]
    E --> A["audio.ts - Web Audio API"]
    C -->|game over| G["/game-over page with score"]
    H["/api/health route"] --> J["JSON status"]
```

| Area | Tool and version | Role |
|---|---|---|
| Framework | Next.js 15.5.31 | App Router pages, metadata, headers |
| Language | TypeScript 5.9.3 | Strict types across the game |
| UI | React 18.3.1, Tailwind CSS 3.4.19 | Components and styling |
| Rendering | HTML5 Canvas API | The whole game is drawn on one canvas |
| Audio | Web Audio API | All 12 sounds are synthesized, no files |
| Typography | Google Sans & Open Sans | Loaded via Google Fonts for UI and canvas HUD |
| Persistence | localStorage | Scores, statistics, achievements, settings |

**Security:** the game has no backend, no accounts and no database, so nothing sensitive is stored server side. `next.config.ts` sends a Content Security Policy and standard security headers on every route, and all player data stays in the browser.

<details>
<summary><strong>API reference</strong></summary>

`GET /api/health`: returns the app status as JSON.

```json
{ "status": "ok", "timestamp": "2026-12-23T08:16:38.254Z", "version": "0.1.0" }
```

| Status | Meaning | Fix |
|---|---|---|
| 200 | App is up | Nothing to do |

</details>

<a id="structure"></a>

## <img src="https://api.iconify.design/lucide/folder-tree.svg?color=%233B82F6" width="22" height="22" alt=""> Structure

```text
Nebula-Runner-Game/
    docs/
        images/
            og.png          README banner image
    public/
        icons/              app icons for the web manifest
        og.png              social card
        favicon.svg         pixel ship logo
        llms.txt            short summary for language models
        manifest.webmanifest  installable web app manifest
        robots.txt          crawler rules and sitemap URL
    src/
        app/
            about/          About and contact page
            api/health/     health check route
            game/           the game screen
            game-over/      result screen
            layout.tsx      root layout, metadata, JSON-LD
            not-found.tsx   404 shell
            page.tsx        landing page
            sitemap.ts      generated sitemap
        components/
            ui/             button primitive
            GameCanvas.tsx  game loop, interceptor & hazard rendering, input
            MobileControls.tsx  docked touch D-pad for small screens
            NotFoundScene.tsx  animated 404 canvas
            PrivacyBanner.tsx  local-storage consent notice
        hooks/
            useGameEngine.ts  player, obstacles, spawning, difficulty
        lib/
            game/
                __tests__/  unit tests for pure game utilities
                audio.ts    procedural sound engine
                constants.ts  every tuning number in one place
                storage.ts  localStorage wrapper
    next.config.ts          security headers and CSP
    tailwind.config.ts      theme tokens
    package.json            scripts and dependencies
```

### <img src="https://api.iconify.design/lucide/file-code.svg?color=%23F97316" width="18" height="18" alt=""> Key files

| File | What it does | Why it exists | How it connects |
|---|---|---|---|
| `src/app/layout.tsx` | Sets metadata, viewport and the JSON-LD graph | One place for SEO and the page shell | Wraps every route |
| `src/components/GameCanvas.tsx` | Runs the animation loop, draws every entity, reads input | The game itself | Uses `useGameEngine` and `audio.ts`, calls `onEndGame` |
| `src/hooks/useGameEngine.ts` | Holds mutable game state in refs and spawns obstacles | Keeps the 60fps loop out of React re-renders | Used by `GameCanvas.tsx` |
| `src/lib/game/storage.ts` | Reads and writes scores and settings | Persistence with corrupt-data protection | Used by the game and result pages |
| `src/lib/game/constants.ts` | All tuning numbers and colors | Avoids magic numbers in the loop | Imported everywhere in the engine |
| `src/lib/game/audio.ts` | Synthesizes all sounds | No audio assets needed | Called from the engine |
| `next.config.ts` | Security headers and CSP | Safer default responses | Applied to every route |

<a id="tech-stack"></a>

## <img src="https://api.iconify.design/lucide/layers.svg?color=%2314B8A6" width="22" height="22" alt=""> Tech stack

| Tool | Role |
|---|---|
| <img src="https://api.iconify.design/simple-icons/nextdotjs.svg" width="18" height="18" alt=""> **Next.js** | App Router framework |
| <img src="https://api.iconify.design/simple-icons/react.svg?color=%2361DAFB" width="18" height="18" alt=""> **React** | UI and hooks |
| <img src="https://api.iconify.design/simple-icons/typescript.svg?color=%233178C6" width="18" height="18" alt=""> **TypeScript** | Strict typing |
| <img src="https://api.iconify.design/simple-icons/tailwindcss.svg?color=%2306B6D4" width="18" height="18" alt=""> **Tailwind CSS** | Styling and responsive layout |
| <img src="https://api.iconify.design/simple-icons/lucide.svg?color=%23F56565" width="18" height="18" alt=""> **Lucide** | Icons |
| <img src="https://api.iconify.design/simple-icons/vitest.svg?color=%236E9F18" width="18" height="18" alt=""> **Vitest** | Unit tests for the pure game utilities |
| <img src="https://api.iconify.design/simple-icons/vercel.svg" width="18" height="18" alt=""> **Vercel** | Hosting |

<a id="how-it-works"></a>

## <img src="https://api.iconify.design/lucide/workflow.svg?color=%23EC4899" width="22" height="22" alt=""> How it works

1. **Input:** `GameCanvas.tsx` listens to mouse, touch and key events and writes a target position into a ref. The mobile D-pad dispatches a `nebula-move` event that moves the same ref.
2. **Loop:** one `requestAnimationFrame` loop updates the ship with velocity and tilt, spawns asteroids, black holes, lasers, speed zones, boosters and power-ups from `useGameEngine.ts`, and increases difficulty at score thresholds 100, 300 and 600.
3. **Draw:** every entity is drawn on the single canvas, including particles, parallax stars and the HUD. Audio is synthesized on the fly by `audio.ts`.
4. **Persist:** on collision, `storage.ts` saves the high score, game count and total score to localStorage, and the app routes to `/game-over` with the score. If localStorage is unavailable or corrupt, the game falls back to defaults and keeps playing.

<a id="case-study"></a>

## <img src="https://api.iconify.design/lucide/book-open.svg?color=%23EC4899" width="22" height="22" alt=""> Case study

**Context:** a personal project by Muhammad Tanveer Abbas: a small arcade game with no backend, aimed at anyone who wants a quick run on desktop or phone.

**Problem:** a game loop fights React. Re-rendering on every frame drops the frame rate, especially on phones.

**Constraints:** no server, no assets pipeline for audio, must run on mobile browsers, and everything persists locally.

**Approach:** the whole simulation lives in refs inside `useGameEngine.ts`, and React only renders the shell. The canvas is drawn imperatively each frame. Sounds are synthesized with oscillators instead of shipping files. Difficulty is derived from score, not timers.

| Decision | Chosen | Alternative | Reason | Cost of this choice |
|---|---|---|---|---|
| Rendering | One canvas | DOM elements per entity | Hundreds of entities stay cheap | No CSS for game objects, all drawing is manual |
| State | Refs for the loop | React state per frame | Avoids a re-render per frame | Data does not react by itself, callers must read refs |
| Audio | Synthesized | Audio files | Zero bytes of audio, every sound adjustable | More complex code in `audio.ts` |
| Storage | localStorage | A backend leaderboard | No accounts, no server cost, works offline after load | Scores are per browser, not global |

**Outcome:** a playable game with four difficulty tiers, nine obstacle and power-up systems, mobile controls, persistent statistics and a passing unit test suite, deployed at https://nebula-space-runner.vercel.app/.

<a id="deployment"></a>

## <img src="https://api.iconify.design/lucide/cloud-upload.svg?color=%230EA5E9" width="22" height="22" alt=""> Deployment

Deploys to Vercel with no environment variables:

```bash
vercel --prod
```

Then check:

1. [ ] Launch game starts a run and the ship responds to mouse, WASD/arrows, and touch
2. [ ] A collision shows Game over and a score on `/game-over`
3. [ ] `/api/health` returns status ok

<a id="limitations"></a>

## <img src="https://api.iconify.design/lucide/triangle-alert.svg?color=%23F59E0B" width="22" height="22" alt=""> Limitations

1. Scores are stored per browser. There is no global leaderboard.
2. There is no service worker, so the page itself needs a connection to load the first time.

<a id="contributing"></a>

## <img src="https://api.iconify.design/lucide/git-pull-request.svg?color=%2310B981" width="22" height="22" alt=""> Contributing

Make one focused change per pull request and run `pnpm lint`, `pnpm typecheck` and `pnpm test` first. Report security issues privately through GitHub's security tab.

<a id="license"></a>

## <img src="https://api.iconify.design/lucide/scale.svg?color=%233B82F6" width="22" height="22" alt=""> License

Released under the MIT license. See [LICENSE](LICENSE).

<a id="community"></a>

## <img src="https://api.iconify.design/lucide/users.svg?color=%23F97316" width="22" height="22" alt=""> Community

<a href="https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game"><img src="https://api.iconify.design/lucide/star.svg?color=%23EAB308" width="14" height="14" alt=""> Star the repo</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game/issues"><img src="https://api.iconify.design/lucide/message-circle.svg?color=%2310B981" width="14" height="14" alt=""> Feature requests</a> ·
<a href="https://muhammadtanveerabbas.vercel.app"><img src="https://api.iconify.design/lucide/globe.svg?color=%233B82F6" width="14" height="14" alt=""> Website</a> ·
<a href="https://github.com/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/github.svg" width="14" height="14" alt=""> GitHub</a> ·
<a href="https://x.com/m_tanveerabbas"><img src="https://api.iconify.design/simple-icons/x.svg" width="14" height="14" alt=""> X</a> ·
<a href="https://linkedin.com/in/muhammadtanveerabbas"><img src="https://api.iconify.design/mdi/linkedin.svg?color=%230A66C2" width="14" height="14" alt=""> LinkedIn</a> ·
<a href="https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game/pulls"><img src="https://api.iconify.design/lucide/code.svg?color=%23F97316" width="14" height="14" alt=""> Contribute</a>
