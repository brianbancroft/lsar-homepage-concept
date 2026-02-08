# 05: About Page (Placeholder Content)

## Goal

Build the `/about` page for the "I'm curious about LSAR" user story. Use placeholder content, but structure the page so the real content can drop in later without restructuring.

## Route

`/about` → `app/about/page.tsx`

## Page structure

### Section 1: Page hero / intro

- **Headline:** Something with character. Not "About Us." Try: "35 volunteers. One job." or "We find people." — something that earns the click.
- **Body:** 2-3 sentences covering:
  - Volunteer ground search and rescue team serving Ladysmith, BC and surrounding area.
  - Founded approximately 1963.
  - Part of BC Search and Rescue Association (BCSARA).
  - ~35 members, respond 24/7, all volunteer.
  - Rescue is free in BC — no one pays for being found.

### Section 2: What we do (disciplines)

A grid or list of SAR disciplines with short descriptions. Use placeholder copy but base it on real LSAR capabilities:

| Discipline | Description placeholder |
|------------|------------------------|
| Ground Search | The core. Grid searches, containment, hasty teams. When someone's missing, this is what deploys first. |
| Rope Rescue | Cliffs, steep terrain, places where gravity works against you. Technical rope systems to get people out. |
| Swiftwater | River and flood response. Fast water doesn't wait and neither do we. |
| Tracking | Reading the ground. Boot prints, broken branches, the trail someone didn't know they left. |
| Navigation | We teach it, we live it. Map, compass, GPS — knowing exactly where you are when it matters. |
| AdventureSmart | Community education program. Helping people not need us in the first place. |

Each discipline gets a card with an icon, title, and 1-2 sentence description.

### Section 3: The 5 myths (optional, condensed)

The old site had a "5 Myths about Search and Rescue" page. Condense the key ones into a FAQ-style accordion or a simple list:

- "I'll get charged for a rescue" → No. Rescue is free in BC. Always.
- "I should wait before calling" → No. Call early. Delays cost time and time costs lives.
- "I should try to find them myself first" → No. You'll contaminate the search area. Call 911 and stay put.
- "SAR only does wilderness rescues" → We go where we're tasked. Urban, rural, backcountry.
- "Volunteers aren't real professionals" → 75+ hours of base training. Ongoing specialized courses. We train constantly.

Placeholder these but write them with conviction.

### Section 4: Contact

- Email: lsar@ladysmithsearchandrescue.com (for non-emergency inquiries and public education).
- Mailing address: P.O. Box 1808, Ladysmith, BC V9G 1B4
- Phone: (250) 734-1897 (non-emergency)
- Explicit note: "This is not an emergency line. For emergencies, call 911."

## Design notes

- This page is for the curious visitor. They're not in a rush. Give the content room to breathe, but don't pad it with meaningless whitespace.
- Use the same visual language as the homepage — dark hero transitioning into lighter content sections.
- Discipline cards should be scannable. Someone should be able to read all six in under 30 seconds.

## Files to create or modify

| File | Action |
|------|--------|
| `app/about/page.tsx` | Create |

## Acceptance criteria

- [ ] Page renders at `/about`.
- [ ] Contains intro, disciplines grid, myths/FAQ, and contact sections.
- [ ] All content is placeholder but structurally complete.
- [ ] Responsive at all breakpoints.
- [ ] Discipline cards are scannable and visually consistent.
- [ ] Contact section clearly separates non-emergency from emergency.
