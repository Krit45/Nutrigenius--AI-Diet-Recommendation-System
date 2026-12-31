# Product Requirements Document (PRD)

## 1. Product summary
NutriGenius AI helps adults create and manage general-wellness meal plans that reflect their goals, dietary pattern, food restrictions, cuisine, budget, schedule, and cooking preferences.

## 2. Problem
People struggle to turn broad goals such as eating more balanced meals, managing food intake, or increasing protein into practical meal choices that fit their culture, budget, time, and dietary preferences.

## 3. Product goals
- Make personalized meal planning understandable and actionable.
- Support vegetarian, non-vegetarian, vegan, eggetarian, pescatarian, and configurable restriction filters.
- Give users practical meal alternatives and consolidated grocery lists.
- Support food logging and progress reflection without shame-based messaging.
- Provide transparent nutrition estimates and explain uncertainty.
- Offer a polished, accessible experience on desktop and mobile.

## 4. Non-goals for initial release
- Diagnosing or treating disease.
- Prescribing therapeutic diets.
- Replacing a registered dietitian or clinician.
- Guaranteeing weight loss, muscle gain, or other outcomes.
- Automated interpretation of medical records.
- Unverified restaurant nutrition claims.
- Social network or public user feed.

## 5. Target users
- Adults seeking general nutrition structure.
- People with vegetarian or other food preferences.
- Users who want Indian meal options.
- Users who need budget- and time-aware meal ideas.
- Users who want basic food and habit tracking.

Do not target minors in the initial release. If minors are supported later, design a separate guardian-consent and professional-review pathway.

## 6. Core user journeys
### Journey A: First-time user
1. Visit landing page.
2. Create account and verify email.
3. Complete optional profile and preference assessment.
4. Review entered information.
5. Generate a general-wellness meal plan.
6. Review nutrition estimates and disclaimers.
7. Save plan and view dashboard.

### Journey B: Replace a meal
1. Open a meal plan.
2. Select Replace.
3. Review alternatives filtered by restrictions, cuisine, budget, and prep time.
4. Compare estimated nutrition.
5. Confirm replacement.
6. Recalculate daily totals from the food database.

### Journey C: Food logging
1. Search verified food database or enter a custom food.
2. Select serving size and quantity.
3. Add to a meal slot.
4. Review calculated nutrition.
5. Edit or remove the entry.

### Journey D: Grocery list
1. Select a plan and date range.
2. Consolidate ingredients and quantities.
3. Review substitutions and estimated cost.
4. Check off items while shopping.

## 7. Feature priorities
### P0 — launch critical
- Responsive marketing site.
- Authentication and account settings.
- Profile and dietary preference onboarding.
- Food database with source/provenance fields.
- Nutrition calculation service.
- Daily and 7-day meal plan generation.
- Diet restriction and allergen validation.
- Meal replacement.
- Food diary and daily nutrition totals.
- Dashboard.
- Grocery list generation.
- Privacy controls and account deletion.
- Admin food/recipe management.
- Logging, error handling, tests, deployment.

### P1 — next release
- 30-day plan templates.
- Recipe collections and favorites.
- Budget estimates.
- Water and habit tracking.
- PDF exports.
- AI nutrition chat for general education.
- Notifications and reminders.
- Progress charts.

### P2 — later / gated integrations
- Food photo recognition.
- Barcode scanning.
- Family profiles.
- Wearable integrations.
- Restaurant guide.
- Subscription billing.
- Challenges and badges.

## 8. Success metrics
- Onboarding completion rate.
- Percentage of generated plans saved.
- Meal replacement completion rate.
- Weekly active users.
- Food logging retention.
- Grocery list usage.
- User-reported usefulness.
- API error rate and latency.
- Percentage of generated meals passing dietary validation.
- Nutrition-data coverage and provenance completeness.

Avoid optimizing for time spent, restrictive eating, or rapid weight change.

## 9. Product principles
- Personalization must be explainable.
- Food restrictions are hard constraints, not preferences.
- Nutrition estimates must show their source and uncertainty.
- User control comes before automation.
- No shame, guilt, or punitive streak messaging.
- Minimize sensitive data collection.
- Clinical needs require qualified professional guidance.
