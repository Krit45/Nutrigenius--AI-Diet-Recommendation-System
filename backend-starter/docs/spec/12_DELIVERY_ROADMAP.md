# Delivery Roadmap and Definition of Done

## Phase 0 — Discovery and foundation
Deliver:
- Approved PRD and SRS.
- Architecture and data model.
- Brand and UI system.
- Repository and CI setup.
- Environment configuration.

Definition of done:
- Team can run frontend and API locally.
- Lint, typecheck, and test commands work.
- Architecture decisions are documented.

## Phase 1 — Core account and onboarding
Deliver:
- Landing page.
- Authentication.
- Profile.
- Dietary preferences.
- Responsive shell.

Definition of done:
- User can register, sign in, complete, edit, and delete profile/preferences.

## Phase 2 — Food and nutrition foundation
Deliver:
- Food data model.
- Admin food management.
- Unit conversions.
- Deterministic nutrition calculations.
- Data provenance.

Definition of done:
- Approved food entries calculate correctly against test fixtures.

## Phase 3 — Diet plans
Deliver:
- Safety gate.
- AI-assisted candidate selection.
- Daily and 7-day plans.
- Restriction validator.
- Meal replacement.
- Review and activation flow.

Definition of done:
- All hard constraints pass server-side tests; nutrient totals are computed by application code.

## Phase 4 — Daily use
Deliver:
- Dashboard.
- Food diary.
- Recipes.
- Favorites.
- Grocery lists.

Definition of done:
- User can log food and see accurate totals, then generate a grocery list from a plan.

## Phase 5 — Engagement and reports
Deliver:
- Progress tracking.
- Water/habit tracking.
- Budget estimates.
- PDF exports.
- Notifications.

Definition of done:
- Data is user-owned, editable, exportable, and reminders are configurable.

## Phase 6 — Advanced integrations
Deliver:
- Food photo estimates.
- Barcode scan if a suitable data source is available.
- Family profiles.
- Wearable integration.
- Subscription billing.

Definition of done:
- Each integration has documented consent, limits, fallback, and failure behavior.

## Phase 7 — Launch readiness
Deliver:
- Security review.
- Accessibility review.
- Performance review.
- Nutrition professional review.
- Legal/privacy review.
- Production deployment.
- Monitoring and backup verification.

Definition of done:
- Release gates in the test plan are satisfied.

## Work tracking template
For every feature record:
- Feature name
- Priority
- Owner
- Status
- Dependencies
- Acceptance criteria
- Test evidence
- Known limitations
- Release version
