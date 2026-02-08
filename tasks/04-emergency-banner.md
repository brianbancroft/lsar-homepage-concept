# 04: Persistent Emergency Banner

## Goal

No matter where someone is on the site, the answer to "I need help" should be zero clicks away. Build a persistent element that keeps 911 accessible at all times without being annoying.

## What to build

This is handled in two places:

### 1. Nav bar 911 button (already specified in Task 01)

The nav already includes a small red "Emergency: 911" button. This covers desktop.

### 2. Mobile floating action button

On mobile (below `md` breakpoint), add a floating action button (FAB) fixed to the bottom-right of the screen:

- Circular, red background, white phone icon.
- `href="tel:911"`
- Slightly transparent when idle, fully opaque on touch.
- Sits above the footer content (z-index managed).
- Does NOT appear on the `/donate` page (optional — discuss with team, but the donate page is a different context).

### 3. Inline emergency section on homepage

The emergency pathway card (Task 03) already handles this on the homepage. No additional inline section needed.

## Design notes

- The FAB should feel like a safety net, not an ad. Keep it small enough to not obstruct content but large enough to hit with a thumb.
- Test on iOS Safari — fixed positioning can be tricky with the bottom toolbar.

## Files to create or modify

| File | Action |
|------|--------|
| `components/emergency-fab.tsx` | Create |
| `app/layout.tsx` | Import and render the FAB (conditionally, mobile only via CSS) |

## Acceptance criteria

- [ ] On mobile, a red circular 911 button is fixed to the bottom-right corner.
- [ ] Tapping it initiates a phone call to 911.
- [ ] On desktop, the FAB is hidden (the nav button handles it).
- [ ] The FAB doesn't overlap critical content or cause scroll issues.
- [ ] Accessible: proper `aria-label="Call 911 for emergency"`.
