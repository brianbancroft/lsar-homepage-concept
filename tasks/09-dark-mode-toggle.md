# 09: Light/Dark Mode Toggle

## Goal

Add a light/dark mode toggle to the navigation bar. The codebase already has dark mode CSS variables defined in `globals.css` (the `.dark` class block) — they're just not wired up to anything.

## What to build

### Toggle button

- Located in the top-right of the nav bar, to the left of the 911 emergency button.
- Icon-only button: sun icon in dark mode, moon icon in light mode (use Lucide's `Sun` and `Moon` icons).
- Smooth icon transition (crossfade or rotation).
- Small and unobtrusive — it's a utility, not a feature.

### Behavior

- **Default:** Respect the user's system preference (`prefers-color-scheme`).
- **Override:** Clicking the toggle overrides the system preference.
- **Persistence:** Store the user's choice in `localStorage` so it survives page reloads and navigation.
- **Implementation:** Toggle the `.dark` class on the `<html>` element.
- **Flash prevention:** Add a small inline `<script>` in the `<head>` (via `app/layout.tsx`) that checks `localStorage` and applies the `.dark` class before the page renders. This prevents the light-mode flash on dark-mode pages.

### Dark mode design

The CSS variables for dark mode already exist in `globals.css`. Verify that:
- The nav bar looks good in both modes (transparent-to-solid transition works in dark mode).
- The footer (zinc-900 background) still looks appropriate — it may need to lighten slightly in dark mode or stay as-is if the contrast works.
- The hero section (Task 02) works with both color schemes.
- Cards and content sections have sufficient contrast in dark mode.
- Supporter logos on the donate page are still readable against a dark background (some logos may have transparent backgrounds — check and add a white card behind them if needed).

## Files to create or modify

| File | Action |
|------|--------|
| `components/theme-toggle.tsx` | Create — the toggle button component |
| `components/nav.tsx` | Modify — add the toggle to the nav bar |
| `app/layout.tsx` | Modify — add inline script for flash prevention |
| `app/globals.css` | Review — dark mode variables already exist, may need tweaks |

## Technical notes

- Do NOT use `next-themes` or any third-party library. This is simple enough to do with a small custom hook + the inline script approach.
- The toggle component will need to handle SSR correctly — use `useEffect` to read from `localStorage` on mount, and render a placeholder until hydration is complete to avoid mismatches.

## Acceptance criteria

- [ ] Toggle button visible in nav bar on all pages.
- [ ] Clicking toggles between light and dark mode.
- [ ] System preference is respected on first visit.
- [ ] User's choice persists across page reloads (localStorage).
- [ ] No flash of wrong color scheme on page load.
- [ ] All pages and components look correct in both modes.
- [ ] Toggle is accessible (proper `aria-label`, keyboard operable).
