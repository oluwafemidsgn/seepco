# Talenta — AI Recruitment Platform (POC)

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
- `components/ui.jsx` — shared primitives: `Avatar`, `AIBadge`, `StatusBadge`, `ScorePill`, `Button`, `Card`, `ScoreBar`. Reuse these; don't hand-roll new button/card styles.
- `components/Logo.jsx` — the Talenta wordmark/mark.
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

Defined as Tailwind tokens in `app/globals.css` under `@theme`:

- Brand blue `#0f65ef` (`bg-brand`, `text-brand`)
- **AI soft-blue** `#d0e1fd` (`bg-ai` / `text-ai-ink`) — use the `AIBadge` / `bg-ai` styling **wherever AI generated or scored something**. This is the signature "AI moment".
- Canvas `#f7fafc`, surface white / `#f6f6f6`
- Card radius 24px (`rounded-card`); buttons are pill (`rounded-full`) or 12px (`rounded-btn`)
- Negative letter-spacing on all headings (handled globally for `h1`–`h4` / `.font-display`)
- Enterprise SaaS feel — heavy white space, clear hierarchy (think Linear / Notion / Vercel).

### Font caveat

The brief specified "Charlie Display from Fontshare", but **that font does not exist on Fontshare** (the API returns empty for it). So:
- `'Charlie Display'` is declared first in `--font-display` — used automatically if the client has it licensed/installed.
- **Clash Display** (a real Fontshare face, closest match) is loaded as the visible fallback, then `system-ui`.

To swap in the real Charlie Display files, update the `@import` and `--font-display` in `app/globals.css` — it's a one-line change.

## Conventions

- Client interactivity (forms, filters, tabs, calendar, stars) uses `"use client"` + local `useState`. Pages that are purely presentational stay server components.
- Keep every empty state filled with content and every screen presentation-ready.
- Naming, placeholder copy, and brand ("Talenta") are placeholders — easy global swaps if real values arrive.
