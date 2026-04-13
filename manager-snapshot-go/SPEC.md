# Manager Snapshot Go — Specification

## Overview
Mobile-first manager dashboard for Rate Me Go. Real-time rep performance intelligence with Critical Alerts feed, Representative Rankings grid, and COSMIC Analysis panel.

## Design System
- **Theme:** Dark mode, Sovereign Aesthetic
- **Colors:** See `cosmic_executive/DESIGN.md`
- **Typography:** Manrope (headlines), Inter (body)
- **No-Line Rule:** Use tonal shifts, not borders

## UI Structure

### Top Nav
- Logo: "Rate Me"
- Right: Notifications icon + Profile avatar

### Header
- Title: "Manager Snapshot"
- Subtitle: "Real-time intelligence for representative performance."
- Search input with icon

### Critical Alerts Feed
- Section title + "3 New" badge
- 3 alert cards with color-coded left border:
  1. Score Drop (error/red) — 2m ago
  2. Coaching Needed (secondary/cyan) — 1h ago + COSMIC INSIGHT badge
  3. Integrity Flag (tertiary/purple) — 3h ago

### Representative Rankings Grid
- 2-column grid
- Top Performer: Marcus Chen, 9.8, sparkline, +4%
- At Risk: Liam Foster, 6.2, sparkline, -12%

### COSMIC Analysis Panel
- Glass panel with blur
- Auto-awesome icon
- Insight text (italic)
- Confidence: 97% + Data Verified badges

### Bottom Nav (mobile)
- 4 tabs: Capture, Dashboard (active), Search, Alerts
- Dashboard highlighted as active

## Output
`/Users/sokpyeon/.openclaw/workspace/rate-me/manager-snapshot-go/index.html`