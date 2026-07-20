# Feature & Technical Justification

## Which MVP features I chose and why

**Must-have (all three):** Transaction CRUD, monthly budgets by category, and a dashboard with income/expense/balance are the minimum product loop. Without create → categorize → compare against budget, there is no finance tracker.

**Should-have selections:**
1. **Budget vs actual** — highest business value for a finance MVP; turns raw spend into actionable status (OK/WARN/OVER).
2. **Pie chart visualization** — quick comprehension of where money goes; low effort with Recharts.
3. **Search & filter** — makes transaction lists usable once data grows; cheap to implement with query params.

## Which features I skipped and why

Skipped recurring transactions, savings goals, multi-account, templates, export, reminders, and themes. Each adds schema + UI surface area disproportionate to proving the core loop in ≤2 hours. Recurring and multi-account especially risk incomplete demos.

## Tech stack decisions and trade-offs

| Decision | Trade-off |
|---|---|
| **Java/Spring Boot** instead of NestJS | Matches claimed backend skill; slightly heavier bootstrap than Node, but excellent validation/security defaults |
| **React + Vite + Tailwind** | Fastest UI velocity vs Angular/MUI for this timeframe |
| **Redux Toolkit** | More boilerplate than Zustand, but satisfies assessment requirement cleanly |
| **JWT email/password** vs Google auth | Avoids OAuth client setup friction; still demonstrates authenticated user context |
| **H2 default + Postgres profile** | Guarantees 3-command local run; still shows real RDBMS path via Docker |

## AI tool selection and usage strategy

Used Cursor AI as the primary accelerator for scaffolding and CRUD patterns, then personally reviewed auth filters, budget aggregation math, and error handling. AI drafted UI shells; I adjusted layout, brand, and responsive behavior.

## Time management / scope

Hour 1 mindset: runnable vertical slice (auth → transactions → budgets → dashboard).  
Hour 2 mindset: budget status colors, chart, filters, tests, README, prompt log, commits.  
Cut anything that did not strengthen the demo narrative.
