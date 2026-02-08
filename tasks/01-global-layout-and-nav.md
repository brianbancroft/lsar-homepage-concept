# 01: Global Layout, Navigation, and Footer

## Goal

Build the shared chrome that wraps every page: a top navigation bar and a footer. Right now `layout.tsx` is barebones — just an `<html>` + `<body>` with no nav or footer.

## What to build

### Navigation bar

- Sticky top, transparent-to-solid on scroll (use a subtle backdrop-blur + border-bottom that appears after ~20px scroll).
- **Left:** "LSAR" wordmark (text, not a logo image — we don't have one yet). Link to `/`.
- **Right (desktop):** horizontal links — About, Join, Donate, and a highlighted "Emergency: 911" link styled as a small filled button (red or high-contrast).
- **Right (mobile):** hamburger icon toggling a full-screen overlay menu. The 911 button should remain visible at all times, even before the hamburger is opened.
- Keep it tight. No mega-menus, no dropdowns.

### Footer

- Dark background (zinc-900 or similar).
- Three columns on desktop, stacked on mobile:
  1. **Contact** — P.O. Box 1808, Ladysmith, BC V9G 1B4 · (250) 734-1897 · lsar@ladysmithsearchandrescue.com
  2. **Links** — About, Join, Donate, BCSARA (external: https://bcsara.com)
  3. **Legal / misc** — "Rescue is free in British Columbia." · "LSAR does not solicit donations by telephone." · &copy; year
- Keep the copy blunt and useful. No "follow us on social media" unless there are actual accounts to link.

### Layout changes

- In `app/layout.tsx`, render the nav and footer around `{children}`.
- Import and configure a font. The current CSS references "Avenir Next" as a system fallback. That's fine, or swap in Inter/Geist via `next/font`. Dealer's choice but pick one and commit.
- Set appropriate `<meta>` description and `og:title` / `og:description` for base metadata.

## Files to create or modify

| File | Action |
|------|--------|
| `components/nav.tsx` | Create |
| `components/footer.tsx` | Create |
| `app/layout.tsx` | Modify — import and render Nav + Footer |
| `app/globals.css` | Possibly add scroll-triggered utility if needed |

## Acceptance criteria

- [ ] Nav renders on every page, is sticky, and transitions from transparent to opaque on scroll.
- [ ] Mobile hamburger menu works. 911 button is always visible.
- [ ] Footer renders on every page with contact info, links, and legal lines.
- [ ] No layout shift on page load.
- [ ] All links point to the correct routes (`/`, `/about`, `/join`, `/donate`).
- [ ] Pages that don't exist yet (about, join) can 404 for now — that's fine, they'll be built in later tasks.
