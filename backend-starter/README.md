# NutriGenius AI

Personalized nutrition planning for adults (general wellness, not medical advice).
Monorepo: `packages/shared` (nutrition + safety engine), `apps/api` (Express + MongoDB), `apps/web` (React + Vite).
Product spec lives in `docs/spec/`.

## Quick start
```bash
npm install
npm test                      # 15 engine tests (node:test via tsx)
cp .env.example .env          # fill MONGODB_URI and two 32+ char JWT secrets
npm run dev:api               # http://localhost:4000  (/health, /ready)
npm run dev:web               # http://localhost:5173  (proxies /api)
```

## Design rules (from the spec)
- The LLM never produces nutrient numbers. All totals come from `mealNutrition()` over food records.
- Diet and allergy rules are hard filters in `isMealSafe()`. Unknown allergen data excludes a food for allergic users.
- The safety gate (`assessSafety`) runs before any target or plan: minors, pregnancy/breastfeeding, medical diets and eating-disorder concern get an explanation instead of a plan.
- If no safe meal exists for a slot, the engine refuses rather than relaxing a restriction.

## Status: see DEVELOPMENT_PROGRESS.md
