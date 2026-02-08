# 03: Homepage Pathway Cards

## Goal

Directly below the hero, present four cards that map to the four user stories. These are the front door to every major section of the site. A visitor should be able to glance at them and immediately route themselves.

## The four pathways

### 1. "I'm curious about LSAR"
- **Icon:** Binoculars, compass, or similar exploration icon from Lucide.
- **Title:** "What do we actually do?"
- **Description:** One line. Something like: "Ground search, rope rescue, swiftwater ops, and why your neighbour volunteers weekends for it."
- **CTA:** "Find out" → links to `/about`

### 2. "I want to join"
- **Icon:** Users or UserPlus from Lucide.
- **Title:** "Join the team"
- **Description:** One line. Something like: "Pick your path — field ops, rope work, logistics, or behind-the-scenes. We'll tell you what it actually takes."
- **CTA:** "See the paths" → links to `/join`

### 3. "I need help"
- **Icon:** Phone or Siren from Lucide.
- **Title:** "Someone is lost or hurt"
- **Description:** Direct. "Call 911. That's it. Don't wait. Don't search alone. Don't feel bad about calling."
- **CTA:** "Call 911" → `tel:911` — styled as a red/urgent button, not a subtle link.
- **Note:** This card should visually stand out from the others. Different background color (dark or red-tinted), or a border treatment that signals urgency.

### 4. "I want to donate"
- **Icon:** Heart or HandHeart from Lucide.
- **Title:** "Fund the gear, fund the training"
- **Description:** One line. Something like: "Every dollar goes to equipment, courses, and keeping 35 volunteers ready to move at 2 AM."
- **CTA:** "Donate" → links to `/donate`

## Layout

- On desktop (md+): 4-column grid, equal width.
- On tablet (sm): 2x2 grid.
- On mobile: single column stack.
- Cards should have a subtle hover lift effect (already present in current code — keep it).
- Consider making the "I need help" card span full width on mobile to really emphasize it.

## Design notes

- The copy on these cards matters. It's the first real decision point for every visitor. Don't be boring. Don't be corporate. Write like a human who respects the reader's time.
- The emergency card (story 3) must never blend in with the others. It's the most important pathway on the site even though it's the shortest.

## Files to create or modify

| File | Action |
|------|--------|
| `app/page.tsx` | Modify — replace existing 3-card grid with 4-card pathway section |

## Acceptance criteria

- [ ] Four cards render below the hero.
- [ ] Each card links to the correct destination.
- [ ] Emergency card is visually distinct (color, weight, or size).
- [ ] Responsive layout works at all breakpoints.
- [ ] Copy is specific to LSAR, not generic nonprofit filler.
