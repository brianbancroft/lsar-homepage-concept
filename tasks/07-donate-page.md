# 07: Donate Page (Real Content)

## Goal

Rebuild the `/donate` page. This is the one page with **real production assets** — sponsor/supporter logos already exist in `public/donate/`. Use them. This page should make someone feel good about giving and make existing supporters feel recognized.

## Route

`/donate` → `app/donate/page.tsx` (already exists — rewrite it)

## Page structure

### Section 1: Page hero

- **Headline:** The current "Your support shows up in the field." is solid. Keep it or sharpen it. Alternative: "Every dollar hits the ground." or "You buy the rope. We do the climbing."
- **Body:** Short. "We're 35 volunteers. We don't get paid. Your donations fund the training, equipment, and vehicle maintenance that keep us ready to respond at 2 AM on a Tuesday."
- **CTA:** "Call to donate: (250) 734-1897" (primary button) + "Back to Home" (secondary)

### Section 2: How to donate

A clean card with:

- **Mailing address:**
  Ladysmith Search and Rescue
  P.O. Box 1808
  Ladysmith, BC, Canada V9G 1B4

- **Phone:** (250) 734-1897
- **What we accept:** Cash and equipment donations.
- **Where the money goes:** "All donations go toward training, equipment purchase and maintenance, and keeping our members field-ready. Nothing is wasted." (This is from the real site content.)

### Section 3: Fraud warning

Keep this — it's from BCSARA policy and it's important:

> **BC SAR groups do not solicit funds by telephone.**
> If someone calls you claiming to raise money for search and rescue, do not donate. Verify directly with us first.

Style this as a callout/alert banner, not buried in paragraph text. Use a warning icon and a slightly different background (amber/yellow tint or bordered).

### Section 4: Our supporters

This is the showcase. Use the real assets.

#### Supporter data (from existing code — preserve exactly)

| Name | Image | Category |
|------|-------|----------|
| Province of British Columbia | `/donate/province-bc.png` | Government |
| Town of Ladysmith, BC | `/donate/town-ladysmith.png` | Government |
| Cowichan Valley Regional District | `/donate/cowichan-valley-regional-district.png` | Government |
| David Stalker Excavation | `/donate/david-stalker-excavation.jpg` | Corporate |
| Rotary Club of Chemainus | `/donate/rotary-chemainus.jpg` | Service Club |
| Ladysmith Health Care Auxiliary | `/donate/ladysmith-health-care-auxiliary.jpg` | Service Club |
| Royal Canadian Legion Branch #171 Ladysmith and Branch #191 Chemainus | `/donate/royal-canadian-legion.jpg` | Service Club |
| Fraternal Order of Eagles Aeries #2101 of Ladysmith, BC | `/donate/fraternal-order-eagles.gif` | Service Club |
| Ladysmith Lions Club | `/donate/ladysmith-lions-club.png` | Service Club |

#### Layout for supporters

- Group by category: Government, Corporate, Service Club.
- Each category gets a subheading.
- Display logos in a grid (3 columns desktop, 2 tablet, 1 mobile).
- Each supporter card: logo image (use `next/image` with `object-contain`), name below, category tag.
- The existing implementation is close — refine the styling but keep the data structure.

### Section 5: Funding context (brief)

A short paragraph noting how LSAR is funded:

- "As a not-for-profit society, LSAR funds operations through donations, sponsorship, gaming grants, and community funding opportunities. Every contribution — corporate, private, or in-kind — directly supports our ability to respond."

This provides context without being a hard sell.

## Design notes

- The donate page should feel warm but not saccharine. These are real people doing hard work. The tone is grateful and direct, not weepy.
- Supporter logos vary wildly in quality and aspect ratio (PNG, JPG, one GIF). The `object-contain` approach in the current code handles this well. Keep it.
- The fraud warning is non-negotiable. It must be visible. People have been scammed by fake SAR fundraising calls. Don't bury it.

## Files to create or modify

| File | Action |
|------|--------|
| `app/donate/page.tsx` | Rewrite |

## Assets (already present — do not modify)

All in `public/donate/`:
- `province-bc.png`
- `town-ladysmith.png`
- `cowichan-valley-regional-district.png`
- `david-stalker-excavation.jpg`
- `rotary-chemainus.jpg`
- `ladysmith-health-care-auxiliary.jpg`
- `royal-canadian-legion.jpg`
- `fraternal-order-eagles.gif`
- `ladysmith-lions-club.png`

## Acceptance criteria

- [ ] Page renders at `/donate`.
- [ ] All 9 supporter logos render correctly with proper `alt` text.
- [ ] Supporters are grouped by category.
- [ ] Fraud warning is visually prominent (callout/alert style).
- [ ] Contact info and mailing address are present.
- [ ] Responsive at all breakpoints.
- [ ] Page uses `next/image` for all supporter logos.
