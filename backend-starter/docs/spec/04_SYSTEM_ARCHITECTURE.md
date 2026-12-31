# System Architecture

## 1. Architecture overview
Use a modular monolith for the initial release. It is easier to build, test, and deploy than microservices, while preserving clear module boundaries.

### Components
1. React web client.
2. Express API.
3. MongoDB database.
4. Nutrition calculation module.
5. Food and recipe data module.
6. AI provider adapter.
7. Background job worker for long tasks and notifications.
8. Object storage for user-uploaded images and exports.
9. Email provider.
10. Optional payment provider.

## 2. Suggested repository structure
```text
nutrigenius/
  apps/
    web/
      src/
        app/
        components/
        features/
          auth/
          onboarding/
          dashboard/
          diet-plans/
          food-diary/
          recipes/
          groceries/
          progress/
          ai-coach/
        hooks/
        lib/
        routes/
        styles/
    api/
      src/
        config/
        middleware/
        modules/
          auth/
          users/
          profiles/
          foods/
          recipes/
          nutrition/
          diet-plans/
          meal-logs/
          groceries/
          progress/
          assistant/
          notifications/
          admin/
        jobs/
        utils/
        server.ts
  packages/
    shared/
      schemas/
      types/
      constants/
  docs/
  .env.example
  README.md
```

## 3. Backend modules
- Auth: credentials, verification, password reset, sessions.
- Users: account and preferences.
- Profiles: onboarding and measurements.
- Foods: food records and nutrient provenance.
- Recipes: ingredients and calculated nutrition.
- Nutrition: deterministic calculation and unit conversions.
- Diet plans: generation orchestration and validation.
- Meal logs: actual consumed food.
- Groceries: ingredient aggregation.
- Progress: user-entered measurements and trends.
- Assistant: safe LLM interactions.
- Admin: controlled content and system management.

## 4. AI boundary
The LLM is not the source of truth for nutrient numbers.
1. Server retrieves approved food and recipe records.
2. Server computes nutrition deterministically.
3. LLM proposes meal combinations using approved food IDs.
4. Server validates every ID, restriction, quantity, and total.
5. Server computes final totals.
6. User reviews before saving.

Reject model output that references unknown food IDs or violates hard constraints.

## 5. Asynchronous jobs
Use a queue for:
- Multi-day plan generation.
- PDF export.
- Email notifications.
- Scheduled reminders.
- Large report generation.

Provide job status: queued, processing, completed, failed.

## 6. Reliability
- Centralized error middleware.
- Request IDs.
- Structured logs.
- Health and readiness endpoints.
- Database connection retry policy.
- AI timeout and retry with limits.
- Provider fallback only when configured.
- Idempotency keys for payment and expensive job creation.

## 7. Data flow: plan generation
User request → API auth → profile validation → safety gate → nutrition estimate → approved food retrieval → LLM meal selection → schema validation → dietary/allergen validation → deterministic nutrient calculation → plan draft → user review → save.
