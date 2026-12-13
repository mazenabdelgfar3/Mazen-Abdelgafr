<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

## Project Reference & Architecture Rules

`AGENTS.md`, `PRD.md`, and `docs/erd.png` are the primary sources of truth for this project (`mazen-landing-page`).

### 1. Database & ERD Alignment (`docs/erd.png`)
All database models, relations, and queries must strictly align with `docs/erd.png`:
- `leads` (`id`, `name`, `email`) — has many `lead_notes`
- `admin_users` (`id`, `name`, `email`) — writes many `lead_notes`
- `lead_notes` (`id`, `lead_id` FK -> `leads.id`, `admin_id` FK -> `admin_users.id`, `note`)
- `projects` (`id`, `name`, `status`)

### 2. Required Implementation Order
Work must proceed strictly in the following phases (never skip ahead without user approval):
1. **Phase 1 — Database & Schema**: Setup Prisma + PostgreSQL and finalize `prisma/schema.prisma` aligned with `docs/erd.png`.
2. **Phase 2 — Lead Flow & Notifications**: Implement the client/lead submission flow (server validation, DB persistence, and notification trigger).
3. **Phase 3 — Admin Dashboard & Projects**: Build `/admin` dashboard and `projects` management with `revalidatePath` on mutations.

### 3. Tech Stack & Coding Standards
- **Framework**: Next.js App Router (`app/`), TypeScript in strict mode (no `any`).
- **Styling & UI**: Tailwind CSS, RTL (`dir="rtl"`), Arabic typography (`IBM_Plex_Sans_Arabic` + `JetBrains_Mono`), `framer-motion` (configured carefully without unnecessary extra libraries).
- **Security**: Validate all inputs on the server, never expose secrets or internal admin data to client components, and protect `/admin` routes.

### 4. Project Skills (`.agents/skills/`)
- `safe-implementation` (`.agents/skills/safe-implementation/SKILL.md`): Safe coding & modification, strict TS, server validation, `revalidatePath`.
- `code-erd-security-review` (`.agents/skills/code-erd-security-review/SKILL.md`): Review code against `AGENTS.md`, `PRD.md`, and `docs/erd.png` for bugs, security risks, scope creep, and leftover mock data.
- `ui-ux-mobile-first` (`.agents/skills/ui-ux-mobile-first/SKILL.md`): RTL Arabic UI/UX, mobile-first responsiveness, and clean motion.

### 5. Agent Conflict-Prevention Rule (قاعدة منع التضارب بين الـ Agents)
- **Rules & Skills First**: Any updates to `AGENTS.md`, `PRD.md`, or `.agents/skills/*` MUST be completed first before any application code is modified.
- **Read Latest Disk State**: Always read the latest state of target files from disk immediately before editing code; never rely on stale memory or assumptions.
- **No Concurrent Edits on Shared Files**: Never modify the same files concurrently if another agent or reviewer is working on or reviewing them. Keep changes strictly scoped to the active task/phase.

