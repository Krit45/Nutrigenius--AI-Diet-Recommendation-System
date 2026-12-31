# Software Requirements Specification (SRS)

## 1. Scope
This specification describes functional and non-functional requirements for the NutriGenius AI web application.

## 2. Functional requirements

### FR-01 Account and authentication
- Users can register, sign in, sign out, verify email, reset password, and delete accounts.
- Passwords must be securely hashed.
- Protected routes require valid authentication.
- Admin permissions must be checked server-side.

### FR-02 Profile and onboarding
- Users can enter age band/date of birth only if genuinely required; prefer age in years for calculation.
- Users can set height, weight, units, activity, goals, meal frequency, budget, cuisine, and cooking time.
- Users can choose dietary patterns and exclusions.
- Allergies and medically advised restrictions must be stored separately from dislikes.
- Users can review, edit, and delete profile information.

### FR-03 Nutrition calculations
- The server calculates estimates using documented formulas.
- Inputs and formula versions are stored for reproducibility.
- Results include caveats and must not be presented as diagnosis.
- Unsupported or unsafe cases are routed to a safety notice instead of automated targets.

### FR-04 Food database
- Food items include canonical name, locale names, serving units, nutrient values, source, source date, and confidence/status.
- Nutrient values are normalized per 100 g or 100 ml where possible.
- Admins can create, review, approve, archive, and correct entries.
- User-submitted foods are visibly marked unverified until reviewed.

### FR-05 Recipe database
- Recipes include ingredients, quantities, instructions, servings, cuisine, dietary tags, allergen declarations, prep time, and nutrition calculated from ingredients.
- Recipe nutrition is recalculated when serving size changes.
- Recipes with incomplete ingredient data must show incomplete estimates.

### FR-06 Meal-plan generation
- Users can request a daily or 7-day plan.
- The service creates a plan draft, validates constraints, calculates totals, and asks the user to review/save.
- Plans must respect allergies and hard exclusions.
- Plans must not use unsupported clinical assumptions.
- Failed validation triggers regeneration or a clear failure response.

### FR-07 Meal replacement
- Users can request alternatives for a meal.
- Alternatives must satisfy hard dietary constraints.
- The service compares nutrition and cost estimates.
- Users confirm before a plan is changed.

### FR-08 Food diary
- Users can add, edit, and delete food log entries.
- Each entry stores food reference, amount, serving unit, meal slot, and nutrient snapshot.
- Daily totals are computed server-side.

### FR-09 Grocery list
- Users can create lists from a plan and date range.
- Ingredients are normalized and consolidated.
- Quantities, units, optional estimated cost, and checked status are stored.
- User edits must be preserved.

### FR-10 Dashboard and analytics
- Dashboard displays plan, logged food, calculated daily totals, and selected trends.
- Charts must be based on actual records, not fabricated demo data.
- Empty states explain how to add data.

### FR-11 AI assistant
- Assistant can explain general nutrition concepts and help navigate the user's plan.
- It cannot diagnose, prescribe treatment, or override professional advice.
- It must not invent personal logs or nutrient facts.
- It must escalate clinical or high-risk questions to a qualified professional.

### FR-12 Notifications
- Users can configure notification type, channel, time, and timezone.
- Notifications can be disabled globally.
- Do not send sensitive health details in email subject lines or push previews.

### FR-13 Export
- Users can export their own meal plans, grocery lists, and food logs.
- Export jobs must enforce ownership checks.
- Exports include date generated and nutrition-data caveats.

### FR-14 Admin
- Admins can manage food, recipes, content, users, and system configuration according to role.
- Admin actions are audit logged.
- Admins must not casually view private user health-related entries.

## 3. Non-functional requirements
- Responsive from 360px mobile width upward.
- WCAG 2.2 AA target for key flows.
- Server-side authorization for all private resources.
- Input validation on client and server.
- Rate limiting for authentication, AI, and upload endpoints.
- Structured logs without secrets or unnecessary sensitive data.
- API p95 latency target: under 800 ms for ordinary reads under expected launch load; AI generation is asynchronous and may take longer.
- Backups and restore procedure documented.
- All external integrations must fail gracefully.
- Support reduced motion.
- Avoid layout shift and optimize images.

## 4. Acceptance criteria
A release is acceptable only when:
- All P0 journeys work end-to-end.
- Restriction and allergy tests pass.
- Nutrition totals match deterministic test fixtures.
- Unauthorized users cannot access another user's records.
- Mobile onboarding and plan review are usable.
- Errors, empty states, and loading states exist.
- No critical or high-severity security issues remain.
