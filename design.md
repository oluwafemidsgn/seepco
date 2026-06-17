# Seepco AI OS — Design System

A portable reference for the visual language used across Seepco AI OS. This document captures the *system* — tokens, rules, and recurring patterns — so it can be lifted into a sibling project and re-themed (most likely just by swapping the brand color) while keeping the same look and feel.

> **Re-theming note:** Almost everything that gives this design its character is structural — tight letter-spacing, generous radii, the nested grey-on-white cards, the pixel-grid motif, and the IBM Plex Sans type. The *only* brand-specific decision is the orange. Change the `--orange-*` ramp and the whole system re-skins cleanly. See [Re-theming](#re-theming) at the end.

---

## 1. Design Principles

These are the rules that make the UI feel cohesive. Follow them and new screens will match automatically.

1. **Soft, rounded, generous.** Cards use a large `24px` radius; inputs and buttons use `16px`. Nothing is sharp. Padding is roomy (`32–56px` inside the main card).
2. **Tight typography.** Every text element carries negative `letter-spacing` (`-0.02em` to `-0.05em`, tighter as text gets larger). This is the single most recognizable trait — never ship text at default tracking.
3. **Quiet greys, one loud accent.** The interface is built almost entirely from an 11-step grey ramp on near-white backgrounds. Orange appears sparingly — brand mark, primary buttons, the active pixel cells, focus rings, links. It should always feel like an event.
4. **Nested cards, not borders.** Hierarchy is shown by nesting a lighter surface inside a white card (white → `grey-50`), with `0.5px` hairline borders rather than heavy strokes or drop shadows. Shadows appear only on hover.
5. **The pixel grid is the brand.** A motif of small rounded squares (the "pixel grid") recurs everywhere: large decorative grids bleeding off the top-right of cards, and 3×3 mini-grids used as agent/avatar icons. It replaces conventional iconography for anything agent-related.
6. **Calm, fast motion.** Transitions are short (`0.15s`–`0.3s`). Hover states lift elements `1–2px` and add a soft shadow; active states scale down slightly (`0.97–0.98`). Content reveals with a small fade-and-rise.
7. **Hairlines everywhere.** Borders are `0.5px`, not `1px` — they read as a faint edge, never a line.

---

## 2. Design Tokens

All tokens live in `tokens.css` under `:root` and are consumed via `var(--token)`. Reproduce this file first in any new project.

### Color — Brand
| Token | Value | Use |
|---|---|---|
| `--orange-50` | `#fff5f2` | Faint orange wash (pill backgrounds, link hover) |
| `--orange-100` | `#ffe9e1` | Light pixel cells, avatar background, focus accents |
| `--orange-400` | `#ff9165` | Focus border, disabled primary button |
| `--orange-500` | `#ff5c00` | **Primary brand** — buttons, brand text, active cells, links |

> Hover for primary orange uses a hardcoded `#e65200` (a darker shade not in the token set). When re-theming, define this as a `--orange-600` token.

### Color — Greyscale (11 steps)
| Token | Value | Typical use |
|---|---|---|
| `--grey-950` | `#111419` | Primary text |
| `--grey-900` | `#252a31` | — |
| `--grey-800` | `#333943` | Body text in cards |
| `--grey-700` | `#49525f` | — |
| `--grey-600` | `#5f6979` | Labels, secondary text |
| `--grey-500` | `#7d899b` | Subtitles, muted text |
| `--grey-400` | `#aab2bd` | Nav (inactive), captions, placeholders-emphasis |
| `--grey-300` | `#d5d9de` | Faint placeholders, timestamps, idle icons |
| `--grey-200` | `#e7e9ec` | Hairline borders, grey pixel cells |
| `--grey-100` | `#f4f5f6` | Hover background, message bubbles, input fill |
| `--grey-50` | `#fafafb` | App background + nested card surface |

There is also a semantic alias set (`--al-50` … `--al-950`) that maps 1:1 onto the grey ramp — a carryover from the merged KMS module. New work should prefer the `--grey-*` names.

### Color — Status
| Token | Value |
|---|---|
| `--success-500` | `#1d8a4e` |
| `--warning-500` | `#c47c00` |
| `--danger-500` | `#e53935` |

> Form error states currently hardcode `#e53935`; prefer `var(--danger-500)`.

### Typography
| Token | Value |
|---|---|
| `--font` | `'IBM Plex Sans', sans-serif` |

Single typeface for everything. Load weights **400 (regular), 500 (medium), 600 (semibold)**. No weight above 600 is used.

### Radius
| Token | Value | Use |
|---|---|---|
| `--radius-card` | `24px` | Cards, main surface, chat box, search bar |
| `--radius-input` | `16px` | Text inputs, inner chat card |
| `--radius-btn` | `16px` | Buttons (large/full-width) |
| `--radius-pill` | `999px` | Pills, chips, avatars, search fields |
| `--radius-medium` | `12px` | FAQ items, small tiles |
| `--radius-small` | `8px` | Nav items, small buttons, icon buttons |
| `--card-radius` | alias → `--radius-card` | (legacy AI OS pages) |
| `--inner-radius` | alias → `--radius-input` | (legacy AI OS pages) |

> Smaller inline buttons (e.g. the chat "Ask"/"Send" button) use a hardcoded `8px` rather than `--radius-btn`. Radius scales down with element size.

### Layout
| Token | Value |
|---|---|
| `--card-width` | `555px` (login card) |
| `--max-content` | `800px` (chat/reading column) |
| `--sidebar-width` | `276px` (expanded) |
| `--sidebar-collapsed` | `64px` |

### Shadows
| Token | Value |
|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.04)` |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.06)` |
| `--shadow-lg` | `0 8px 24px rgba(0,0,0,0.08)` |

> Hover shadows are intentionally very soft and used sparingly. Common inline values: card hover `0 4px 20px rgba(0,0,0,0.05–0.06)`; login card resting `0 2px 24px rgba(0,0,0,0.04)`. Shadows are almost never used at rest.

### Transitions
| Token | Value |
|---|---|
| `--transition-fast` | `0.15s ease` |
| `--transition-base` | `0.2s ease` |
| `--transition-slow` | `0.3s ease` |

Most micro-interactions use `0.15s`. Layout changes (sidebar collapse) use `0.3s cubic-bezier(0.4,0,0.2,1)`.

### Z-index
| Token | Value |
|---|---|
| `--z-dropdown` | `100` |
| `--z-toast` | `1000` |
| `--z-modal` | `2000` |

---

## 3. Typography Scale

Sizes are not tokenized; they're applied inline but follow a consistent scale. Letter-spacing tightens as size grows.

| Role | Size | Weight | Letter-spacing | Color |
|---|---|---|---|---|
| Display / page title | `36px` (login) / `32px` (pages) | 600 | `-0.05em` / `-0.04em` | `--grey-950` |
| Section title | `20px` | 600 | `-0.04em` | `--grey-600` |
| Body large / nav | `16px` | 400–600 | `-0.04em` | varies |
| Body | `15px` | 400–500 | `-0.03em` | `--grey-950` / `--grey-800` |
| Secondary / desc | `14px` | 400 | `-0.025em`–`-0.035em` | `--grey-500` |
| Small / preview | `13px` | 400 | `-0.025em` | `--grey-400`/`500` |
| Label | `12px` | 400 | `-0.03em` | `--grey-600` |
| Caption / timestamp | `10–11px` | 400 | `-0.02em` | `--grey-300`/`400` |
| **Section eyebrow** | `11px` | 600 | **`+0.06em` UPPERCASE** | `--grey-400` |

> Note the one exception to tight tracking: the small uppercase **section eyebrow label** (`.section-label`) uses *positive* `0.06em` tracking — the standard treatment for tiny uppercase overlines.

Line-height: body copy `1.5–1.7`, headings `1.1–1.15`.

---

## 4. Core Layout Patterns

### App shell (authenticated screens)
```
.app  → display:flex; height:100vh; padding:20px 20px 20px 0;
  .sidebar     (276px, or 64px collapsed)
  .main-card   (flex:1, white, 24px radius, 0.5px grey-200 border, overflow hidden)
```
The app background is `--grey-50`. The main card floats on it as a white panel with a hairline border. There is right/top/bottom padding around the card but **no left padding** — the sidebar sits flush to the window edge.

### Main card internals
- `position: relative; overflow: hidden` — so the decorative pixel grid can bleed off the top-right and be clipped.
- A scroll container inside (`.main-card__scroll` / `.page-scroll`) with `padding: 32px 56px 56px`, `gap` between sections of `24–32px`, and **hidden scrollbars** (`scrollbar-width:none` + `::-webkit-scrollbar{display:none}`).
- Page content starts with `margin-top: 60px` to clear the deco grid overlay.

### Reading / chat column
Centered, `max-width: 800px` (`--max-content`), `margin: 0 auto`. Used for chat headers, message lists, and composers so long-form content never spans the full card.

### Login / unauthenticated screen
Centered single column: brand mark at top (`margin-top:64px`), a `555px` white card (`--card-width`) vertically centered, footer at bottom. Decorative pixel grids are vertically centered against the left and right window edges.

---

## 5. Signature Component: The Pixel Grid

This is the brand's defining visual element. Small rounded squares ("cells") in three tones.

**Cell tones** (consistent everywhere):
- `--dark`  → `--orange-500` (the accent)
- `--light` → `--orange-100`
- `--grey`  → `--grey-200`
- `--bg`    → `--grey-50` (used in large deco grids to "punch holes")

**Two scales:**

1. **Decorative grids** (`.deco-grids` / `.pixel-grids`) — multiple `6×6` grids of `13px` cells (`gap: 7.6px 9.5px`, cell radius `2px`), positioned absolutely. On app screens they sit at `top:-52px; right:0` so they bleed off the top-right corner of the main card. On the login screen they're vertically centered on both side edges.

2. **Agent icons** (`.agent-card__icon`, `.agent-pill__icon`, etc.) — a `3×3` grid standing in for an avatar/logo. Cell size scales with context:
   - `5px` cells — inline (chat header pill, conversation list, dashboard cards)
   - `7px` cells — the "thinking" indicator
   - `10px` cells — large agent tiles on the Agents page

   Each agent gets a distinct on/off pattern of dark/light/grey cells, so the 3×3 acts as a unique generative glyph per agent.

When re-theming, the pixel grid keeps working as long as `--dark`/`--light` track the new brand ramp.

---

## 6. Component Library

### Buttons

**Primary (large / full-width)** — `.btn-continue`
- `background: --orange-500`; white text; `16px/600`, `-0.04em`; padding `14px 32px`; radius `--radius-btn` (16px).
- Hover `#e65200`; active `scale(0.98)`; disabled `--orange-400` + `not-allowed`.
- Optional inline spinner (`16px`, 2px ring, `spin 0.7s linear infinite`) revealed via a `.loading` class.

**Primary (inline / compact)** — `.chat-ask-btn`, `.chat-send-btn`, `.search-btn`, `.help-contact__btn`
- Same orange + white, but smaller padding (`4–8px × 16–20px`) and smaller radius (`8–10px`). `14–16px` text.
- Hover `#e65200`; active `scale(0.97)`.

**Icon button** — `.header-btn`, `.chat-icon-btn`, `*__more-btn`
- Square (`24–32px`), radius `6–8px`, no fill at rest, `--grey-300/400` glyph.
- Hover: glyph → `--grey-600/950`, background → `--grey-100/200`.

**Text/ghost** — links like `.bookmark-card__open` use orange text with an `--orange-50` hover background.

### Inputs

**Text field** — `.form-input`
- Fill `--grey-100`, `0.5px --grey-200` border, radius `--radius-input` (16px), padding `12px 24px`, `14px` text, `-0.03em`.
- Placeholder `--grey-500`.
- **Focus:** border → `--orange-400`, fill → white. (Focus is shown by the orange hairline + the surface turning white, not a glow.)
- Error: border → `--danger-500`.
- Password fields add right padding for an inline `.toggle-password` eye button.

**Search field** — two variants:
- Pill style (`.nav-sub__search`, `.help-search`): `--grey-50/100` fill, hairline border, leading icon, `focus-within` turns border orange. Caret color is orange (`caret-color: --orange-500`).
- Bar style (`.search-bar`): full-width `--grey-50` fill at `24px` radius with a primary search button on the right.

**Chat composer** — `.chat-card`
- A borderless textarea inside a `--grey-50` (chat page) or white (dashboard) inner card at `16px` radius. Auto-grows; placeholder `--grey-300`.
- Action bar below: left "Add" button, right cluster of icon buttons + the primary Ask/Send button.

### Cards & Surfaces

**Main card** — the white panel (see Layout).

**Nested content card** — `--grey-50` background, `24px` radius, no border at rest. This is the default container for grouped content (chat box, agent tiles, AI message cards).

**Interactive card** (`.agent-card`, `.agent-row`, `.bookmark-card`, `.help-card`)
- Rest: `--grey-50` fill, `0.5px solid transparent` border (reserves space so hover doesn't shift layout).
- Hover: fill → white, border → `--grey-200`, lift `translateY(-1 to -2px)`, soft shadow `0 4px 20px rgba(0,0,0,0.05)`.
- Active: returns to `translateY(0)`.
- Reveal on load via `cardReveal`/`rowReveal` (fade + rise from `translateY(10–12px)`), typically staggered.

### Pills & Chips

- **Suggestion pill** (`.pill`): `--orange-50` fill, near-white hairline, full-pill radius, hover → `--orange-100` + `translateY(-1px)`.
- **Citation chip** (`.citation-chip`): `--grey-100` fill, pill radius; hover turns orange (`--orange-50` bg, `--orange-500` text, `--orange-100` border).
- **Agent tag** (`.convo-item__agent-tag`): tiny `10px` text in a `--grey-100` pill.
- **Agent pill** (`.agent-pill`): bordered pill (hairline) holding a 3×3 pixel icon + name + chevron; used in the chat header as the agent selector.

### Navigation (Sidebar)

- Brand text top-left in orange `16px/600`. A collapse button toggles between `276px` and `64px` with a `0.3s cubic-bezier` width/padding transition; labels/chevrons fade out and `max-width` collapses to 0.
- **Nav item** (`.nav-item`): `16px`, `--grey-400` at rest; hover → `--grey-950` text + `--grey-100` bg; active → `--grey-950` (no fill). Radius `8px`.
- **Expandable group** (`.nav-group`, native `<details>`): a summary row with a chevron that rotates `180°` when `[open]`; reveals an indented `.nav-sub` list (smaller `14px` items) and an inline pill search. This is the Knowledge Base dropdown pattern.
- **User block** (`.sidebar__user`): circular avatar (`40px`, `--orange-100` bg, `--orange-500` initials), name `14px`, role `10px --grey-400`, and a kebab menu button.

### Messages (Chat)

- **User bubble** (`.msg__bubble`): right-aligned, `--grey-100` fill, asymmetric radius `16px 16px 4px 16px`, max-width `75%`.
- **AI card** (`.msg__card`): left-aligned, `--grey-50` fill, mirrored radius `4px 16px 16px 16px`, max-width `88%`, `15px` text at `1.7` line-height. Preceded by a tiny source label.
- **Thinking state**: a 3×3 `7px` pixel icon beside a muted label with animated `…` dots (`thinkDots`).
- **Meta row**: timestamps (`11px --grey-300`) plus small icon actions revealed near the message; AI replies can show an action bar with feedback (thumb) buttons.
- New messages animate in with `msgReveal` (`0.3s cubic-bezier(0.22,1,0.36,1)`, fade + 10px rise).

### Lists & Disclosure

- **Conversation row** (`.convo-item`): icon box (`40px`, `12px` radius, grey-50, hairline) + title/preview + right-aligned meta; hover reveals a more-button and applies the grey-50→hairline treatment.
- **FAQ item** (`.faq-item`): a full-width question button with a chevron that rotates on `.faq-item--open`; answer hidden/shown via the open class. Hairline border appears on hover.

---

## 7. Motion

| Interaction | Treatment |
|---|---|
| Hover (cards) | `translateY(-1 to -2px)` + soft shadow, `0.15–0.2s` |
| Active (buttons) | `scale(0.97–0.98)`, `0.1s` |
| Focus (inputs) | border → `--orange-400`, surface → white (no glow) |
| Content enter | fade + rise from `10–12px`, `0.3s`, often staggered |
| Sidebar collapse | width/padding `0.3s cubic-bezier(0.4,0,0.2,1)`; labels fade + collapse `max-width` |
| Chevron toggle | `rotate(180deg)`, `0.2s` |
| Spinner | `spin 0.7s linear infinite` |
| Thinking dots | `thinkDots 1.2s infinite steps(1)` |

Keyframes used: `spin`, `cardReveal`, `rowReveal`, `msgReveal`, `thinkDots`.

---

## 8. Accessibility & Conventions

- **Hidden scrollbars** are used widely — make sure keyboard/scroll still works; don't rely on a visible scrollbar as an affordance.
- **Focus** is communicated with an orange hairline + surface change rather than an outline; ensure interactive elements retain a visible focus state when porting (consider adding `:focus-visible` outlines for keyboard users).
- **Hairline borders** at `0.5px` can disappear on non-retina displays — acceptable as a "barely there" edge, but never the sole carrier of critical meaning.
- Color is paired with shape/position (e.g. agent identity = unique pixel pattern, not just hue), which keeps it robust for color-vision differences.
- Single font family, three weights — fast to load and consistent.

---

## 9. File Map (reference)

| File | Responsibility |
|---|---|
| `tokens.css` | All design tokens (`:root`). **Port this first.** |
| `styles.css` | Login screen: card, form, primary button, side pixel grids. |
| `dashboard.css` | App shell, sidebar (collapsible), main card, deco grids, chat box, agent cards. |
| `chat.css` | Chat layout: header, message bubbles/cards, thinking state, composer. |
| `agents.css` | App shell variant + agents grid (large pixel-icon tiles), search bar. |
| `inner-pages.css` | Shared patterns for conversations, bookmarks, help (lists, cards, FAQ). Depends on `dashboard.css`. |
| `kms.css` | Knowledge Base module (merged in) — reuses the same tokens. |
| `document.css`, `legal-chat.css` | Per-screen specifics, same language. |

---

## 10. Re-theming

To adapt this system to the new project for the same company:

1. **Copy `tokens.css` verbatim.** Keep the grey ramp, radii, shadows, transitions, and layout tokens — they carry the look.
2. **Swap the orange ramp.** Replace `--orange-50/100/400/500` with the new brand's tints. Add a `--orange-600` token for the `#e65200` hover (and replace the hardcoded `#e65200`/`#e53935` occurrences with tokens while you're at it).
3. **Keep IBM Plex Sans** unless the new brand mandates a different face. If you change it, keep the tight letter-spacing scale — that's load-bearing for the aesthetic.
4. **Keep the pixel grid.** It re-colors automatically from the brand ramp. It's the strongest piece of brand equity here.
5. **Don't add weight.** Resist heavier borders, darker shadows, or default letter-spacing — those are the things that would make it read as a generic template instead of *this* system.
