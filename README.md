# Ledgerly — AI-Powered Personal Finance Tracker

MVP personal finance tracker built for a time-boxed developer assessment (~1.5–2 hours) with strategic AI assistance.

**Brand:** Ledgerly  
**Demo login:** `demo@finance.app` / `demo1234`

## Tech stack (and why)

| Layer | Choice | Justification |
|---|---|---|
| Frontend | React + Vite + TypeScript | Fastest modern SPA bootstrap; strong ecosystem |
| Styling | Tailwind CSS v4 | Utility-first = responsive UI without fighting CSS |
| State | Redux Toolkit | Explicit requirement; clean async thunks for API |
| Charts | Recharts | Lightweight pie chart for expense breakdown |
| Backend | Java 21 + Spring Boot 4 | Matches claimed Java skill; strong validation/security |
| Auth | JWT (email/password) | Faster than Google OAuth credential setup in a timed challenge |
| Database | H2 (default) / PostgreSQL (optional profile) | H2 = 2-command local run; Postgres available via Docker |

## MVP features shipped

### Must-have
1. **Transaction management** — create/read/update/delete income & expenses with categories  
2. **Budget creation** — monthly category limits with upsert  
3. **Dashboard** — income vs expenses, balance, remaining budget  

### Should-have (chosen 3)
4. **Budget vs actual** — spent/limit, % used, green/yellow/red status  
5. **Data visualization** — pie chart of expenses by category  
7. **Search & filter** — description search + category/type filters  

### Explicitly skipped (time/impact)
- Recurring transactions, savings goals, multi-account, templates, CSV export, bill reminders, dark mode — valuable later, not required to prove end-to-end MVP.

## Setup (3 commands)

Prerequisites: Java 21+, Node 20+, Maven wrapper included.

```bash
# 1) Start API (H2 file DB auto-created under backend/data)
cd backend && ./mvnw spring-boot:run

# 2) Install frontend deps (first time only)
cd ../frontend && npm install

# 3) Start UI
npm run dev
```

Open http://localhost:5173 and sign in with the demo user.

### Optional PostgreSQL

```bash
docker compose up -d
cd backend && ./mvnw spring-boot:run -Dspring-boot.run.profiles=postgres
```

## Find Screenshots

Capture after first run and drop into `docs/screenshots/`:

- `login.png` — auth screen with demo credentials hint  
- `dashboard.png` — totals + pie chart + budget bars  
- `transactions.png` — CRUD + filters on mobile/desktop
- `budget.png` — shows budget acc to category 

> Placeholder note: run the app once, then add real screenshots before GitHub submission.

## Tests

```bash
# Backend unit tests (BudgetCalculator + yearMonth validation)
cd backend && ./mvnw test

# Frontend unit tests (money formatter + status colors)
cd frontend && npm test
```

## API overview

| Method | Path | Description |
|---|---|---|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login → JWT |
| GET/POST/PUT/DELETE | `/api/transactions` | Transaction CRUD + filters |
| GET/POST/DELETE | `/api/budgets` | Budget list/upsert/delete |
| GET | `/api/dashboard` | Monthly dashboard aggregates |

## AI tools used

See [`AI_PROMPTS.md`](./AI_PROMPTS.md) for the full prompt trace.  
See [`JUSTIFICATION.md`](./JUSTIFICATION.md) for feature/trade-off rationale.

Primary AI usage: scaffolding, CRUD boilerplate, Tailwind layout drafts, and unit-test stubs — then manual review/hardening of auth, validation, and budget math.

## What I'd add with more time

1. Recurring transactions + monthly budget copy  
2. Bar chart for multi-month trends  
3. CSV export and stronger E2E tests  
4. Google OAuth  
5. Production Docker image for API + UI

## Project structure

```
backend/     Spring Boot API
frontend/    React + RTK + Tailwind UI
docs/        Screenshots & notes
docker-compose.yml
AI_PROMPTS.md
JUSTIFICATION.md
```
