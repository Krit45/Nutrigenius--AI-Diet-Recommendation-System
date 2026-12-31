# Development progress

## Done and tested
- Shared engine: Mifflin-St Jeor targets, calorie floor, safety gate, diet/allergy filtering, 7-day planner, alternatives. 15 passing tests, including every diet x allergen combination.

## Written but NOT yet run or tested (no dependencies installed when generated)
- API: env validation, register/login (bcrypt, JWT access token, rate limit), plan preview/create/list/alternatives, health/ready.
- Web: minimal plan-preview page.
Run `npm install && npm run typecheck` first and fix anything it reports.

## Not started
- Email verification, password reset, refresh-token rotation, Google sign-in, account deletion and data export.
- Food and recipe database in MongoDB with admin management; real nutrition data source.
- Food diary, grocery lists, water/weight/workout tracking, progress charts.
- LLM adapter (provider-agnostic, schema-validated, IDs from approved candidates only).
- Notifications, PDF export, subscriptions, admin dashboard, audit logs.
- API integration tests, e2e tests, accessibility review, deployment config.

## Blocking before any public use
- Replace starter food values (`starter_unreviewed`) with a licensed/verified dataset.
- Registered dietitian review of formulas, thresholds, food data and disclaimers.
- Legal/privacy review for each launch market.
