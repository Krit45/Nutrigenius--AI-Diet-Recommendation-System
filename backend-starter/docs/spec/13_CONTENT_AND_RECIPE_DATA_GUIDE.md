# Content and Recipe Data Guide

## 1. Data sourcing
Use reputable, licensed nutrition sources and record source name, reference, retrieval date, and license/usage terms. Do not scrape or republish proprietary databases without permission.

Potential sources to evaluate include national food composition tables, government nutrition datasets, or licensed nutrition APIs. Confirm geographic relevance and usage rights before integration.

## 2. Food record requirements
- Canonical food name.
- Local names and language variants.
- Food category.
- Raw/cooked/prepared state.
- Edible portion.
- Nutrients per 100g/ml.
- Standard serving conversion.
- Allergens and cross-contact notes when known.
- Source and verification status.

## 3. Recipe standards
- Ingredient quantities in grams/ml where possible.
- Cooking state and method.
- Number of servings.
- Preparation and cooking time.
- Allergen declaration.
- Dietary tags.
- Nutrition calculated from ingredient records.
- Clear source and image rights.

## 4. Image policy
Use licensed, owned, or properly attributed images. Keep image URLs stable and optimize them. Never imply an image is an exact representation of a user's meal.

## 5. Review workflow
Draft → data validation → nutrition review → allergen review → approval → publish → periodic re-review.

## 6. Localization
Support:
- Metric units by default for India.
- INR for local cost estimates.
- Indian food names and regional variants.
- English initially; design for future localization.
- Local timezone for reminders and food diary dates.
