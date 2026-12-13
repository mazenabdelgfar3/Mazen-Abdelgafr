---
name: ui-ux-mobile-first
description: UI/UX and Mobile-First skill for RTL Arabic layouts, typography, responsive design, and project-aligned Framer Motion animations without extra library bloat.
---

# UI/UX & Mobile-First (RTL Arabic)

Use this skill whenever building or updating frontend pages and components in `mazen-landing-page`.

## Design & Technical Rules
1. **RTL & Arabic Typography**:
   - Respect `dir="rtl"` and `ar_EG` conventions across spacing, alignment, icons, and reading flow.
   - Use the project's configured fonts (`IBM_Plex_Sans_Arabic` for UI/copy and `JetBrains_Mono` for technical accents).
2. **Mobile-First Responsiveness**:
   - Design and verify mobile viewports first (`390px`, `430px`), then scale up cleanly to tablet (`768px`) and desktop (`1024px`, `1440px`) without horizontal overflow or cramped tap targets.
3. **Motion & Dependencies**:
   - Use the project's existing `framer-motion` setup (`EASE`, `spring`, and variants) consistently and subtly.
   - Do **not** install extra UI/animation libraries unless explicitly approved.
4. **PRD Consistency**:
   - Keep copy, sections (Hero, Services, «كلمني إمتى؟» 1-2-3-4, «هنساعدك إزاي؟», Projects, Contact & Social), and CTAs faithful to `PRD.md`.
