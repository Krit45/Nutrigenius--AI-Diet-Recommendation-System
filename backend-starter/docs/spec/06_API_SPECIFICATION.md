# REST API Specification

Base path: `/api/v1`
Use JSON. All authenticated endpoints require a valid session/token. Return consistent errors.

## Standard response
Success:
```json
{
  "success": true,
  "data": {},
  "meta": {}
}
```
Error:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please review the highlighted fields."
  }
}
```

## Authentication
- POST `/auth/register`
- POST `/auth/login`
- POST `/auth/logout`
- POST `/auth/verify-email`
- POST `/auth/forgot-password`
- POST `/auth/reset-password`
- POST `/auth/refresh`

## Profile and preferences
- GET `/me`
- PATCH `/me`
- DELETE `/me`
- GET `/profile`
- PUT `/profile`
- GET `/dietary-preferences`
- PUT `/dietary-preferences`

## Nutrition
- POST `/nutrition/estimate`
- GET `/nutrition/calculators`
- GET `/foods`
- GET `/foods/:foodId`
- POST `/foods/custom` (unverified user entry)

## Diet plans
- POST `/diet-plans/generate`
- GET `/diet-plans`
- GET `/diet-plans/:planId`
- PATCH `/diet-plans/:planId`
- POST `/diet-plans/:planId/validate`
- POST `/diet-plans/:planId/activate`
- POST `/diet-plans/:planId/archive`
- POST `/diet-plans/:planId/meals/:mealId/alternatives`
- PUT `/diet-plans/:planId/meals/:mealId`

For long generation tasks, return `202 Accepted` with a job ID and provide:
- GET `/jobs/:jobId`

## Food diary
- GET `/meal-logs?date=YYYY-MM-DD`
- POST `/meal-logs`
- PATCH `/meal-logs/:logId`
- DELETE `/meal-logs/:logId`

## Recipes
- GET `/recipes`
- GET `/recipes/:recipeId`
- POST `/recipes/:recipeId/favorite`
- DELETE `/recipes/:recipeId/favorite`

## Grocery lists
- POST `/grocery-lists/from-plan`
- GET `/grocery-lists`
- GET `/grocery-lists/:listId`
- PATCH `/grocery-lists/:listId`
- DELETE `/grocery-lists/:listId`

## Tracking
- GET `/progress`
- POST `/progress`
- DELETE `/progress/:recordId`
- GET `/water-logs`
- POST `/water-logs`
- DELETE `/water-logs/:logId`
- GET `/workout-logs`
- POST `/workout-logs`
- PATCH `/workout-logs/:logId`
- DELETE `/workout-logs/:logId`

## AI assistant
- POST `/assistant/messages`
- GET `/assistant/conversations`
- GET `/assistant/conversations/:id`
- DELETE `/assistant/conversations/:id`

## Exports
- POST `/exports`
- GET `/exports/:jobId`

## Admin (role protected)
- GET `/admin/overview`
- CRUD `/admin/foods`
- CRUD `/admin/recipes`
- GET `/admin/users`
- PATCH `/admin/users/:userId/status`
- GET `/admin/audit-logs`

## API requirements
- Validate all request bodies with shared Zod schemas.
- Use pagination for collection endpoints.
- Add rate limits to login, AI, upload, and export routes.
- Enforce ownership checks on every user resource.
- Do not trust userId supplied in request body; derive it from authenticated identity.
- Document request/response examples and status codes in OpenAPI/Swagger.
