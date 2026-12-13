---
name: code-erd-security-review
description: Code, ERD, and Security Reviewer skill that audits changes against AGENTS.md, PRD.md, and docs/erd.png to catch bugs, security risks, scope creep, and leftover mock data.
---

# Code, ERD & Security Reviewer

Use this skill to review any new or modified code before considering a task complete.

## Review Checklist
1. **Alignment with `AGENTS.md` & `PRD.md`**:
   - Does the implementation match the current approved phase?
   - Are there any out-of-scope edits or unrequested refactors?
2. **ERD Compliance (`docs/erd.png`)**:
   - Do models, columns, types, and foreign keys match `leads`, `admin_users`, `lead_notes`, and `projects` in `docs/erd.png`?
3. **TypeScript & Code Quality**:
   - Zero `any` types, no unhandled promise rejections, clean error handling.
4. **Security & Data Integrity**:
   - Are all inputs validated on the server?
   - Are secrets/env vars kept strictly server-side?
   - Are `/admin` routes and mutations properly protected?
   - Is `revalidatePath` called after mutations that affect cached pages?
5. **No Leftover Mock Data**:
   - Ensure no hardcoded dummy arrays, placeholder credentials, or test data remain where real database queries should be used.
6. **Direct Actionable Fixes**:
   - Report exact file paths, line numbers, risk level, and provide direct code fixes for every finding.
