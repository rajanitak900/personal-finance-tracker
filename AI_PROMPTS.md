# AI Prompts Complete Trace

Assessment evidence: prompts used, what AI produced, and what I changed.

## Tooling

- **Primary:** Cursor Agent (Composer) for scaffolding, CRUD, UI, tests, docs
- **Secondary:** Spring Initializr (`start.spring.io`) for Boot 4 Maven skeleton
- **Secondary:** `create-vite` for React + TS template

---

### Prompt 1 — Challenge intake / stack decision
**Ask:** Build the 1.5-hour personal finance tracker assessment; backend must be Java; choose remaining stack.

**AI output:** Proposed React+Vite+Tailwind+RTK, Spring Boot, PostgreSQL/H2, JWT auth; prioritized must-haves + budget-vs-actual, charts, search/filter.

**My changes:** Confirmed H2 as default for setup reliability; Postgres kept as optional profile. Skipped Google OAuth.

---

### Prompt 2 — Project bootstrap
**Ask:** Create repo + Spring Boot + Vite apps.

**AI output:** Generated backend via Initializr (Boot 4.0.0), frontend via Vite React-TS, docker-compose for Postgres.

**My changes:** Added H2 + JJWT dependencies manually; fixed Initializr version (3.x rejected — environment requires Boot ≥4).

---

### Prompt 3 — Backend domain & API
**Ask:** Implement entities, JWT security, transaction/budget/dashboard endpoints with validation and error handling.

**AI output:** Domain models, repositories, services, controllers, `BudgetCalculator`, seeder for demo user.

**My changes:** Reviewed ownership checks (`findByIdAndUser`), tightened yearMonth parsing, verified CORS origins for Vite.

**Code markers:** comments like `AI-generated` / `AI-assisted` on calculator & H2 dependency.

---

### Prompt 4 — Frontend app shell
**Ask:** Build login, dashboard, transactions, budgets with RTK thunks and responsive Tailwind.

**AI output:** Pages, layout, API client, Redux slice, Recharts pie chart, status bars.

**My changes:** Adjusted brand (Ledgerly), color system (forest/coral — avoided purple/cream AI clichés), improved mobile filter stacking.

---

### Prompt 5 — Tests & documentation
**Ask:** Add ≥3 unit tests, README with setup ≤3 commands, justification + AI prompt log.

**AI output:** JUnit tests for `BudgetCalculator` + yearMonth; Vitest for `money`/`statusColor`; README/JUSTIFICATION/AI_PROMPTS drafts.

**My changes:** Expanded prompt trace with modification notes; clarified demo credentials and optional Postgres profile.

---

## Effectiveness summary

| Area | AI effectiveness | Manual effort |
|---|---|---|
| Boilerplate / scaffolding | High | Low |
| CRUD endpoints | High | Medium (auth/ownership review) |
| Budget aggregation math | Medium | High (edge cases, status thresholds) |
| UI polish / branding | Medium | Medium |
| Docs / assessment narrative | High | Medium |

**Key lesson:** AI accelerates structure; understanding and hardening security, ownership, and money math remains human-critical.
