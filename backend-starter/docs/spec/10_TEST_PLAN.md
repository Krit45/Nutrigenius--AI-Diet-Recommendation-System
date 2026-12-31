# Test Plan and Quality Assurance

## 1. Test levels
- Unit tests: calculations, validators, utilities.
- Integration tests: API + database + services.
- End-to-end tests: core user journeys.
- Security tests: authorization, input handling, rate limits.
- Accessibility tests: keyboard, labels, contrast.
- Responsive tests: mobile, tablet, desktop.

## 2. Critical test scenarios
### Authentication
- Valid registration and login.
- Duplicate email rejected.
- Invalid password rejected.
- Password reset token expires.
- Logged-out user cannot access private routes.

### Authorization
- User A cannot read, update, or delete User B's plan, diary, or progress.
- Non-admin cannot access admin routes.
- Admin actions are audit logged.

### Dietary restrictions
- Vegetarian plan excludes meat and fish.
- Vegan plan excludes animal-derived ingredients.
- Eggetarian plan allows eggs but excludes meat/fish.
- Allergy exclusions are never relaxed.
- Unknown allergen data causes exclusion or review, not assumption of safety.
- Conflicting preferences are clarified.

### Nutrition calculations
- Per-100g calculation fixtures match expected results.
- Portion conversion is correct.
- Serving scaling is correct.
- Daily totals equal sum of logged items.
- Missing nutrient fields are handled transparently.
- Invalid units are rejected.

### AI plan generation
- Only approved IDs accepted.
- Invalid JSON rejected.
- Unknown food IDs rejected.
- Hard restrictions validated server-side.
- Retry and timeout behavior works.
- Failed generation does not create an active plan.
- User can review before activation.

### Meal replacement
- Alternative satisfies hard restrictions.
- Nutrient differences are calculated.
- Full-day totals update correctly.
- User confirmation is required.

### Grocery lists
- Duplicate ingredients consolidate correctly.
- Units are not incorrectly combined.
- User edits persist.
- Ownership checks work.

### UI
- Loading, empty, success, and error states exist.
- Forms preserve input after recoverable failure.
- Mobile navigation works.
- No horizontal overflow at 360px.
- Keyboard focus is visible.
- Reduced-motion preference is respected.

## 3. Test data
Use synthetic accounts and synthetic food fixtures. Do not use real user health data in development or automated tests.

## 4. Release gates
- No open critical/high severity defects.
- All P0 tests pass.
- Restriction and allergen test suite passes.
- Calculation fixtures pass.
- Authorization tests pass.
- Backup and restore procedure verified.
- Environment secrets checked.
- Accessibility review completed for core flows.
- Nutrition professional review completed before public nutrition recommendations.
