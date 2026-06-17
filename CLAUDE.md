# Seepco HR — AI Recruitment Platform (POC)

Proof-of-concept for an AI-powered recruitment platform. Client demo, not a dev prototype — design quality and a complete, navigable flow are the priority. All data is mock; there are **no real API calls**.

## Stack

- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4** (config lives in CSS via `@theme`, not a JS config file)
- **lucide-react** for icons — the only UI dependency. No component libraries.
- JavaScript/JSX (no TypeScript). `@/*` path alias → project root.

## Commands

```bash
npm run dev      # dev server (localhost:3000)
npm run build    # production build — keep this passing
npm start        # serve the production build
```

## Architecture

- `app/` — App Router pages, one folder per screen.
- `components/AppShell.jsx` — sidebar + top bar shell. Wrap every **inner** screen in it (`<AppShell title back fullBleed>`). Login (`/`), `/jobs/posted`, and `/offer` are full-page and don't use the sidebar layout the same way.
- `components/ui.jsx` — shared primitives: `Avatar`, `AIBadge`, `StatusBadge`, `ScorePill`, `Button`, `Card`, `ScoreBar`, plus the brand `PixelGlyph` / `PixelField`. Reuse these; don't hand-roll new button/card styles.
- `components/Logo.jsx` — the Seepco HR wordmark + pixel-grid mark.
- `lib/data.js` — **all** mock data: `CANDIDATES`, `SCORECARD`, `STATS`, `ACTIVE_JOBS`, `KANBAN`, `TEAM_SCORES`, `INTERVIEWERS`. One candidate set flows across shortlist → profile → kanban → decision room, so edits here ripple everywhere — keep it consistent.

## Screen map (12 screens + 2 nav targets)

| Route | Screen |
|---|---|
| `/` | Login |
| `/dashboard` | Home — stats, active jobs, AI insight strip |
| `/jobs/new` | AI JD Generator (1.5s fake-AI reveal on "Generate") |
| `/jobs/posted` | Role posted confirmation (animated CSS checkmark) |
| `/jobs` | Jobs list / role dashboard |
| `/jobs/shortlist` | AI-ranked, filterable shortlist |
| `/candidates/[id]` | Candidate profile (tabbed; AI Assessment default) |
| `/pipeline` | Kanban board |
| `/schedule` | Interview scheduler (interactive week calendar) |
| `/evaluate` | Team evaluation (star scoring) |
| `/decision` | Decision room (3-up comparison, AI pick highlighted) |
| `/offer` | Offer sent / pipeline complete |
| `/analytics`, `/settings` | Sidebar nav targets |

Navigation is wired end-to-end — every button goes somewhere. "Move to Interview" on the shortlist routes to `/schedule` to keep the demo flowing rather than mutating board state.

## Design language

Follows the Seepco design system in `design.md`. Defined as Tailwind tokens in `app/globals.css` under `@theme`. The brief: **quiet, restrained, not "AI-looking"** — no gradients, no resting shadows.

- **Quiet greys, one loud accent.** Built almost entirely from an 11-step grey ramp (`grey-50`…`grey-950`) on near-white surfaces. Brand blue `#0F65EF` (`bg-brand`, `text-brand`) appears sparingly — it should feel like an event.
- **No gradients, no shadows on cards.** Hierarchy comes from nested grey-on-white surfaces and `ring-1 ring-line` **hairline borders**, never drop shadows or gradient fills. Hover lifts with a brand-tinted ring, not a shadow.
- **AI accent is quiet, not glittery.** `bg-ai` (= `brand-50`) + `text-ai-ink` (= brand) + a `PixelGlyph`, with a `ring-brand-100` hairline — use this **wherever AI generated or scored something**. The old Sparkles/soft-blue "AI moment" is gone.
- **The pixel grid is the brand.** A 3×3 grid of rounded squares (`PixelGlyph`) replaces conventional iconography for anything AI/agent-related; `PixelField` is the large decorative grid (e.g. the login brand panel). Both re-color from the brand ramp.
- Canvas `#fafafb` (grey-50), surface white / `#f4f5f6`.
- Card radius 24px (`rounded-card`); buttons + inputs are 16px (`rounded-btn`); pills/chips/avatars stay `rounded-full`.
- **Overused Grotesk** (uncut.wtf) is the single typeface — self-hosted variable font at `public/fonts/OverusedGrotesk-VF.woff2`, loaded via `@font-face` in `globals.css` (weight axis 300–900). Tight negative letter-spacing is load-bearing — headings via the global `h1`–`h4` / `.font-display` rules, body via the global `-0.011em`. Never ship default tracking.
- Enterprise SaaS feel — heavy white space, clear hierarchy (think Linear / Notion / Vercel).

To re-theme, swap the `--color-brand*` ramp in `app/globals.css`; the grey ramp, radii, type, and pixel grid carry the look unchanged.

## Conventions

- Client interactivity (forms, filters, tabs, calendar, stars) uses `"use client"` + local `useState`. Pages that are purely presentational stay server components.
- Keep every empty state filled with content and every screen presentation-ready.
- Naming, placeholder copy, and brand ("Seepco HR") are placeholders — easy global swaps if real values arrive.
