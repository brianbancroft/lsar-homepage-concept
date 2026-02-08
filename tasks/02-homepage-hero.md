# 02: Homepage Hero Section

## Goal

Replace the current hero with something that actually hits. The existing one is fine structurally but reads like a template. We want someone landing on this page to immediately understand: these people find lost humans in the woods, and they're serious about it.

## What to build

### Hero layout

- Full-viewport-height hero section (100svh or close to it) with a background that commands attention. Options:
  - A dark, moody gradient (deep forest greens fading to black) with a subtle topographic-map texture overlay.
  - Or a placeholder for a future full-bleed photo with a dark overlay.
- Content vertically centered, left-aligned on desktop, centered on mobile.

### Content

- **Eyebrow:** `LADYSMITH SEARCH & RESCUE` — small caps, tracked out, muted.
- **Headline:** Something with teeth. The current "When someone is missing, we move." is decent. Keep it or sharpen it. The point: urgency without melodrama.
- **Subheadline:** One or two sentences. Communicate: volunteer, 24/7, ground SAR, Ladysmith & area, free to the person being rescued. Don't write a paragraph.
- **CTA buttons:**
  - Primary: "I need help — Call 911" (red/high-visibility, links to `tel:911`)
  - Secondary: "Learn what we do" (ghost/outline, scrolls or links to pathway cards below)
- **Trust line:** Small text below CTAs: "Rescue is free in British Columbia. Calling early helps us find you faster." with a shield or check icon.

### Scroll indicator

- A subtle animated chevron or arrow at the bottom of the hero hinting there's content below. Fades out once the user scrolls.

## Design notes

- The hero sets the entire tone. If it looks like a generic nonprofit template, we've failed. Think outdoor-gear brand meets emergency-services gravity.
- Dark background is strongly preferred — it creates contrast when the user scrolls into the lighter content sections below.
- Ensure the hero works on a 320px-wide phone screen without text overflow.

## Files to create or modify

| File | Action |
|------|--------|
| `app/page.tsx` | Modify — replace existing hero section |
| `components/hero.tsx` | Create (optional — can stay inline in page.tsx if simple enough) |
| `public/` | Add any texture/pattern assets if used |

## Acceptance criteria

- [ ] Hero fills the viewport on load.
- [ ] Headline, sub, and CTAs are readable on both desktop and mobile.
- [ ] "Call 911" button is prominent and unmissable.
- [ ] Dark-to-light transition feels intentional as user scrolls into pathway cards.
- [ ] No horizontal overflow on any screen width.
