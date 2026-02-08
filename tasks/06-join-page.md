# 06: Join Page — Subdiscipline Paths (Placeholder Content)

## Goal

Build the `/join` page for the "I want to join and figure out my path" user story. This page should make someone excited about joining while being honest about what it takes. Structure it so the visitor can self-select a subdiscipline path.

## Route

`/join` → `app/join/page.tsx`

## Page structure

### Section 1: Page hero / intro

- **Headline:** Not "Join Us." Try: "Pick your path." or "We need people who show up." — something that respects the reader.
- **Body:** 2-3 sentences:
  - We take new members periodically (not year-round).
  - You don't need to be a wilderness expert. You need to be reliable, fit enough, and willing to learn.
  - Everyone starts with the same 75-hour GSAR course. After that, you specialize.

### Section 2: The paths (subdiscipline cards)

This is the heart of the page. Two categories of paths:

#### Operational Pathways (field roles)

| Path | What it is | What it takes |
|------|-----------|---------------|
| Ground Search | You're in the field. Grid searches, hasty teams, containment lines. This is where most members start and many stay. | GSAR certification (75 hrs). Physical fitness. Willingness to be out in terrible weather at terrible hours. |
| Rope Rescue | Technical vertical rescue. You're on the cliff, in the harness, managing the systems. | GSAR + Rope Rescue Tech certification. Comfort with heights. Extra training sessions. |
| Swiftwater | River and flood response. Moving water, moving fast. | GSAR + Swiftwater Rescue Tech. Strong swimming. Specialized gear training. |
| Tracking | Reading sign. Following trails that aren't trails. The quiet, detail-obsessed discipline. | GSAR + tracking courses. Patience. A good eye. |

#### Support Pathways (off-field roles)

| Path | What it is |
|------|-----------|
| Team Logistics | Managing base camp, supplies, communications. The operation doesn't run without you. |
| Fundraising & Events | Keeping the lights on. Grant writing, community events, donor relations. |
| Admin & Operations | Paperwork, compliance, scheduling, the unsexy work that makes the team legal and functional. |

Each path gets a card. Operational paths should be more prominent (larger, more detail). Support paths can be a secondary grid below.

### Section 3: What to expect (timeline)

A simple visual timeline or step list:

1. **Apply** — Applications open periodically. Watch this page or email us.
2. **GSAR Course** — 75 hours. Navigation, survival, radio comms, rope basics, tracking, search techniques.
3. **Probation** — Minimum 6 months. You train with the team, respond to tasks, and senior members evaluate you.
4. **Full Member** — You're in. Pick your specializations. Keep training. Show up when the pager goes off.

### Section 4: The ask

A short, honest section:

- We average 20-25 tasks per year. Often nights. Often weekends.
- You need your own basic outdoor gear to start.
- This is volunteer. No pay. But you'll work with people who are there because they give a damn.
- Interested? Email lsar@ladysmithsearchandrescue.com

## Design notes

- The operational path cards should feel like choosing a class in an RPG — each one has a distinct personality. Use different accent colors or icons per discipline.
- The timeline should be dead simple. Don't over-design it.
- The "ask" section at the bottom is the gut-check. Don't sugarcoat the commitment. The right people will lean in, the wrong ones will self-select out. That's the point.

## Files to create or modify

| File | Action |
|------|--------|
| `app/join/page.tsx` | Create |

## Acceptance criteria

- [ ] Page renders at `/join`.
- [ ] Operational and support paths are clearly separated.
- [ ] Each path has an icon, title, and description.
- [ ] Timeline/steps section is present and scannable.
- [ ] "The ask" section is honest about commitment.
- [ ] Contact email is present for inquiries.
- [ ] Responsive at all breakpoints.
- [ ] All content is placeholder but structurally production-ready.
