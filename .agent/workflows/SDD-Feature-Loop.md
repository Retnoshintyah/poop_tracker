---
description: Spec-Driven Development Loop - Triggered by "Create improvement"
---

TRIGGER: User phrase "Create improvement"

STEP 1: INITIALIZATION
- Action: Create folder `improvement/[feature_slug]/`
- Action: Create `spec.md` template.
- Output: "Folder created. Asking Gap Analysis questions..."

STEP 2: GAP ANALYSIS
- Action: Analyze user request.
- Action: Ask 3-5 clarifying questions about edge cases.
- PAUSE: Wait for User Input.

STEP 3: BLUEPRINTING
- Action: Generate `spec.md` (User Stories) and `design.md` (Prisma Schema & Component Tree).
- Output: "Blueprints created. Please review `design.md`."
- PAUSE: Wait for User "CONFIRMED".

STEP 4: ATOMIC PLANNING
- Action: Generate `tasks.md`. Break work into steps taking <10 mins each.
- Output: "Plan ready. Type 'Execute' to start."

STEP 5: EXECUTION LOOP
- Action: Read first unchecked item in `tasks.md`.
- Action: Implement Code -> Run Lint -> Update Task to [x].
- Action: Git Commit.
- REPEAT until all tasks are [x].
