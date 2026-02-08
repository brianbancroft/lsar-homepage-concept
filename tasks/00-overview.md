# LSAR Homepage Redesign: Task Overview

## Project context

Ladysmith Search and Rescue (LSAR) is a volunteer ground SAR team based in Ladysmith, BC. ~35 members. Founded ~1963. Disciplines: ground search, rope rescue, swiftwater, tracking. They also run AdventureSmart community education. They respond 24/7 and rescue is free in BC.

## Tech stack

- Next.js 16 (static export for Vercel)
- Tailwind CSS 4
- shadcn/ui components (card, button already present)
- Lucide icons
- TypeScript

## Four user stories driving the site

| # | Story | Priority | Weight |
|---|-------|----------|--------|
| 1 | "I want to learn more about LSAR out of curiosity" | Long | Medium |
| 2 | "I want to join and figure out my subdiscipline path" | Long | Medium |
| 3 | "I need help" → always 911 | Short | High visibility |
| 4 | "I want to donate" | Long | Has real content |

## What's dropped

- Trip planning page (gone entirely)

## Design principles

- Striking first impression (not corporate-bland)
- Fast to the information — no scrolling through fluff
- Spicy copy — direct, human, occasionally punchy
- Mobile-first
- The donate page is the only page with real production assets (sponsor logos). Everything else uses placeholder content for now.

## Task list

1. `01-global-layout-and-nav.md` — Shared layout, nav bar, footer
2. `02-homepage-hero.md` — Hero section redesign
3. `03-homepage-pathways.md` — The four user-story pathway cards on the homepage
4. `04-emergency-banner.md` — Persistent "Need help? Call 911" element
5. `05-about-page.md` — "Learn about LSAR" content page (placeholder)
6. `06-join-page.md` — "Join us / subdiscipline paths" page (placeholder)
7. `07-donate-page.md` — Donate page (real content, sponsor logos)
8. `08-static-export-and-deploy.md` — Vercel static export config
9. `09-dark-mode-toggle.md` — Light/dark mode toggle in nav

## Suggested execution order

1. **01** (layout/nav) — everything else lives inside this shell
2. **09** (dark mode) — wire it up while the nav is fresh, test both themes as you build
3. **02** (hero) → **03** (pathways) → **04** (emergency FAB) — homepage top-to-bottom
4. **05** (about) and **06** (join) — can be parallel, they're independent pages
5. **07** (donate) — real content, do it after the design language is established
6. **08** (static export) — last, once everything builds clean
