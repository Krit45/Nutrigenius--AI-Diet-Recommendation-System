# NutriGenius AI — Documentation Pack

This pack defines the product, design, architecture, data, APIs, AI behavior, security, testing, and deployment requirements for NutriGenius AI.

## Recommended build order
1. Read `01_PRODUCT_REQUIREMENTS.md` and `02_SRS_FUNCTIONAL_REQUIREMENTS.md`.
2. Review `03_UX_UI_SPECIFICATION.md` and approve the design system.
3. Implement from `04_SYSTEM_ARCHITECTURE.md` and `05_DATABASE_DESIGN.md`.
4. Build endpoints from `06_API_SPECIFICATION.md`.
5. Implement nutrition and AI behavior from `07_NUTRITION_ENGINE_SPEC.md` and `08_AI_PROMPTS_AND_GUARDRAILS.md`.
6. Apply `09_SECURITY_PRIVACY.md`.
7. Verify with `10_TEST_PLAN.md`.
8. Deploy using `11_DEPLOYMENT_RUNBOOK.md`.
9. Track work in `12_DELIVERY_ROADMAP.md`.

## Product positioning
**NutriGenius AI — Personalized Nutrition. Powered by Intelligence.**

A consumer nutrition planning and food-tracking platform. It provides general wellness information and estimates, not medical diagnosis or treatment.

## Baseline technology
- Frontend: React, Vite, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB Atlas with Mongoose
- AI: provider-agnostic LLM adapter (Grok can be configured)
- Charts: Recharts
- Forms/validation: React Hook Form + Zod
- Hosting: Vercel frontend; Render/Railway or equivalent backend
- Media: Cloudinary or equivalent
- Payments: Razorpay for India; Stripe optional

## Important implementation rule
Do not let an LLM calculate or fabricate authoritative nutrient values. The LLM may help select and explain meals, but calorie and macro totals must be computed from a curated/verified food dataset and deterministic portion calculations. Mark estimates clearly.
