# Database Design (MongoDB)

Use Mongoose schemas with strict validation, timestamps, indexes, and ownership fields. Store dates in UTC; retain user timezone separately.

## 1. users
- _id
- email (unique, normalized)
- passwordHash (never return)
- emailVerifiedAt
- roles: user | content_admin | support_admin | super_admin
- status: active | suspended | deletion_pending
- createdAt, updatedAt

## 2. profiles
- userId (unique reference)
- displayName
- ageYears or birthDate only if needed; prefer minimum data
- heightCm
- preferredWeightUnit
- activityLevel
- goal
- targetWeightKg (optional)
- timezone
- country/region (coarse, optional)
- createdAt, updatedAt

## 3. dietary_preferences
- userId (unique)
- dietaryPattern
- excludedIngredients[]
- allergies[] (structured and severity if user chooses to provide)
- intolerances[]
- dislikedFoods[]
- cuisinePreferences[]
- mealCountPreference
- cookingTimeLimitMinutes
- budgetAmount and currency
- createdAt, updatedAt

## 4. foods
- canonicalName
- localizedNames[]
- category
- nutrientsPer100g: energyKcal, proteinG, carbohydrateG, fatG, fiberG, sugarG, sodiumMg
- defaultServing
- allowedDietaryTags[]
- allergens[]
- sourceName
- sourceReference
- sourceUpdatedAt
- verificationStatus: draft | reviewed | approved | archived
- createdBy
- updatedAt

## 5. recipes
- name
- description
- ingredients: [{ foodId, quantity, unit, preparationNote }]
- instructions[]
- servings
- cuisine
- dietaryTags[]
- allergens[]
- prepMinutes
- cookMinutes
- imageAssetId
- nutritionPerServing (calculated snapshot)
- verificationStatus
- source/provenance
- createdAt, updatedAt

## 6. diet_plans
- userId
- title
- goal
- durationDays
- status: draft | active | archived
- calculationSnapshot
- meals[]: [{ date, slot, recipeId?, foodItems[], portionDetails, nutrientSnapshot }]
- validationResults[]
- generatedBy: system | AI-assisted | manual
- promptVersion
- createdAt, updatedAt

## 7. meal_logs
- userId
- consumedAt
- timezone
- mealSlot
- items: [{ foodId?, recipeId?, customName?, quantity, unit, nutrientSnapshot, verificationStatus }]
- notes (optional)
- createdAt, updatedAt

## 8. grocery_lists
- userId
- sourcePlanId
- dateRange
- items: [{ normalizedIngredient, quantity, unit, category, estimatedCost, checked, sourceMealIds[] }]
- currency
- createdAt, updatedAt

## 9. progress_records
- userId
- recordedAt
- weightKg (optional)
- waistCm (optional)
- otherMeasurements (optional)
- note (optional)
- createdAt

## 10. water_logs
- userId
- consumedAt
- amountMl
- createdAt

## 11. workout_logs
- userId
- startedAt
- activityType
- durationMinutes
- optional user-entered notes
- createdAt

## 12. conversations
- userId
- title
- messages: [{ role, content, createdAt, safetyCategory }]
- createdAt, updatedAt

For high volume, move messages into a separate collection.

## 13. favorites
- userId
- resourceType
- resourceId
- createdAt
Unique index on userId + resourceType + resourceId.

## 14. notifications
- userId
- type
- scheduledAt
- sentAt
- status
- preferencesSnapshot

## 15. subscriptions and payments (only when enabled)
- userId
- provider
- providerCustomerId
- providerSubscriptionId
- plan
- status
- periodStart, periodEnd
- payment references
Never store card numbers or CVV.

## Indexing guidance
- users.email unique.
- profiles.userId unique.
- dietary_preferences.userId unique.
- foods canonicalName and category.
- recipes verificationStatus, cuisine, dietaryTags.
- diet_plans userId + createdAt.
- meal_logs userId + consumedAt.
- progress_records userId + recordedAt.
- grocery_lists userId + createdAt.

## Data rules
- Store canonical nutrient values per 100 g/ml where possible.
- Preserve nutrient snapshots in historical logs so later food corrections do not rewrite history.
- Keep source and verification status for nutrition data.
- Enforce user ownership in every query.
- Never expose password hashes or private admin fields.
