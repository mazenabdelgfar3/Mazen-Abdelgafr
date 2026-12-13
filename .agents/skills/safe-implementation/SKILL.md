---
name: safe-implementation
description: Implementation and safe modification skill for Next.js App Router, strict TypeScript, server-side validation, secret protection, and revalidatePath.
---

# Safe Implementation & Modification

Use this skill before writing or modifying any application code in `mazen-landing-page`.

## Mandatory Pre-Edit Checks (Conflict Prevention)
1. **Rules & Skills First**: Ensure `AGENTS.md`, `PRD.md`, and `.agents/skills/` are already finalized before editing any application code.
2. **Read Latest Disk State**: Always read the target files from disk immediately before editing—never rely on memory.
3. **No Concurrent Shared-File Edits**: Do not edit files that another agent/reviewer is actively modifying or reviewing. Stay strictly within the scope of the approved phase.

## Engineering & Safety Rules
1. **Next.js App Router**: Follow the installed Next.js version conventions in `node_modules/next/dist/docs/` and `AGENTS.md`.
2. **Strict TypeScript**: Never use `any`. Define explicit types/interfaces and align database types with Prisma generated types.
3. **Preserve Working Features**: Never break existing working components, routes, or styling outside the current task scope.
4. **Server-Side Validation**: Validate and sanitize all user/admin inputs on the server (Route Handlers / Server Actions) before touching the database.
5. **No Secret Leakage**: Never pass environment secrets, database credentials, or internal admin data to Client Components (`"use client"`).
6. **Cache Revalidation**: Always call `revalidatePath` (e.g., `revalidatePath("/")`, `revalidatePath("/admin")`) after mutations affecting `projects` or public data.
7. **Phase Order**: Follow the phase order in `AGENTS.md` (1: Prisma/PostgreSQL -> 2: Leads & Notifications -> 3: `/admin` & Projects) and do not start a new phase without user approval.
