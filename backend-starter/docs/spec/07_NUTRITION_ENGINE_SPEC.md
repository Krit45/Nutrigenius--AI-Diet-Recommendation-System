# Nutrition and Diet Engine Specification

## 1. Purpose
Provide transparent, deterministic nutrition estimates and safe meal-plan constraints.

## 2. Separation of responsibilities
- Calculation service: deterministic formulas and arithmetic.
- Food database: approved nutrient values and provenance.
- Recommendation engine: selects meals that fit user constraints.
- LLM: optional language and meal-combination assistance, never the authority for nutrient facts.
- Validation service: checks all generated content before display.

## 3. Food data
Store nutrient values per 100 g/ml where available. Convert user portions to grams/ml using reviewed conversion factors. If conversion is unknown, ask for clarification or label the estimate as incomplete.

Required fields:
- Energy kcal
- Protein g
- Carbohydrate g
- Fat g
- Fiber g
- Sodium mg when available
- Source and verification state

## 4. Calculation behavior
- Document the formula and version used for each estimate.
- Validate units and plausible input ranges.
- Return a range or uncertainty note where appropriate.
- Do not output an exact-looking number when inputs are approximate.
- Do not infer medical needs from a goal label.

## 5. Safety gates
Do not automatically create a calorie-deficit or clinical plan for:
- Minors.
- Pregnancy or breastfeeding.
- Known or suspected eating disorder.
- User-reported kidney, liver, cardiac, metabolic, or other conditions requiring therapeutic nutrition.
- Severe allergies with uncertain ingredient data.
- Very low requested calorie targets.
- Rapid weight-change requests.
- Other situations defined by a qualified nutrition reviewer.

In these cases, provide a neutral explanation and recommend qualified professional guidance. The platform may still provide general educational information that does not conflict with the user's professional plan.

## 6. Dietary constraint model
Hard constraints:
- Allergens.
- Explicitly excluded ingredients.
- Dietary pattern exclusions.
- User-declared medical restrictions.

Soft preferences:
- Cuisine.
- Disliked foods (unless marked as exclusion).
- Budget.
- Preparation time.
- Variety.

Hard constraints must never be relaxed to meet calories or macros.

## 7. Plan generation algorithm
1. Validate profile completeness.
2. Run safety gate.
3. Compute estimated requirements if permitted.
4. Retrieve approved foods/recipes matching hard constraints.
5. Build candidate meals.
6. Ask LLM only to rank or compose candidates using approved IDs, if used.
7. Validate every candidate ID and ingredient.
8. Calculate nutrition from database values and portion conversions.
9. Check daily totals and variety.
10. Return draft with estimate labels and sources.
11. Require user review before activation.

## 8. Meal replacement
- Filter candidates by hard constraints first.
- Rank by nutritional similarity, preference, cost, time, and cuisine.
- Show differences, not just a replacement label.
- Recalculate full-day totals after replacement.

## 9. Nutrition display
Use labels such as:
- Verified database value.
- Calculated from verified ingredients.
- Estimated portion.
- User-entered / unverified.

Never imply a food photo estimate is a laboratory measurement.

## 10. Professional review
Before public launch, have a qualified registered dietitian or appropriately credentialed nutrition professional review:
- Formula use.
- Safety thresholds.
- Food database.
- Recipe portions.
- Allergy handling.
- Clinical escalation language.
- User-facing disclaimers.
