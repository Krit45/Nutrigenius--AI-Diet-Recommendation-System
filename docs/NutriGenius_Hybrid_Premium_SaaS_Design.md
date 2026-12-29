# NutriGenius AI — Hybrid Premium SaaS UI/UX Design Specification

**Design option:** 06 — Hybrid Premium SaaS  
**Product:** AI-powered personalized nutrition and wellness platform  
**Version:** 1.0  
**Purpose:** Source of truth for UI design and frontend implementation.

---

## 1. Design vision

Combine the warmth of a premium wellness brand with the clarity and functionality of a modern SaaS dashboard.

The product should feel premium, calm, intelligent, trustworthy, accessible, and practical. It must not look like a generic AI dashboard template.

**Core principle:** make it easy for users to understand today's nutrition, follow or adjust their meal plan, log food, and review progress.

Avoid excessive gradients, glassmorphism, repetitive card grids, decorative animation, fake statistics, and empty space that wastes screen area.

## 2. Brand system

### Color tokens

| Token | Hex | Usage |
|---|---|---|
| Primary forest | `#183F35` | Primary actions, active navigation |
| Deep forest | `#102D26` | Hover states, strong emphasis |
| Sage | `#819A82` | Secondary actions, charts |
| Light sage | `#E7EEE5` | Selected states, soft backgrounds |
| Warm accent | `#D8AD72` | Small highlights |
| Background | `#F6F7F2` | App background |
| Surface | `#FFFFFF` | Panels and forms |
| Main text | `#19251F` | Primary text |
| Muted text | `#7D8981` | Secondary text |
| Border | `#E5EAE3` | Dividers and outlines |
| Success | `#26734D` | Success states |
| Warning | `#A96D19` | Warnings and estimates |
| Danger | `#B54747` | Errors |

Never rely on color alone to communicate status. Pair color with labels/icons and check text contrast.

### Typography
- Primary: Manrope or Plus Jakarta Sans.
- Optional editorial headings: Playfair Display, used sparingly.
- Display: 56/64 px desktop, 38/46 px mobile.
- H1: 40/48 px; H2: 32/40 px; H3: 24/32 px.
- Body: 15/24 px; small: 13/20 px; caption: 12/18 px.

### Layout and spacing
- Use an 8 px spacing scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80.
- Max content width: 1440 px.
- Page padding: 32 px desktop, 24 px tablet, 16 px mobile.
- Panel radius: 14–18 px; buttons 10–12 px; inputs 10 px.
- Use subtle borders and restrained shadows.

## 3. Information architecture

### Public navigation
Home · How It Works · Explore Diets · Recipes · Nutrition Tools · Pricing · About · Sign In · **Build My Plan**

### User application navigation
1. Overview
2. My Diet Plan
3. AI Diet Generator
4. Food Diary
5. Meal Planner
6. Recipes
7. Grocery List
8. Nutrition Tools
9. Fitness & Activity
10. Progress
11. AI Nutrition Coach
12. Settings

### Admin navigation
Overview · Users · Food Database · Recipes · Diet Plans · AI Usage · Content · Feedback · System Health · Audit Logs · Settings.

Admin permissions must be enforced on the server.

## 4. Global application shell

### Desktop
- Left sidebar approximately 248 px wide, collapsible.
- Top utility bar with page title/breadcrumb, notifications, help, and profile menu.
- Main content area with consistent grid and spacing.
- Optional right-side contextual panel on pages where it helps.

### Mobile
- Compact top header.
- Bottom navigation for Home, Plan, Log, Recipes, and More/Profile.
- Secondary destinations in a drawer or More page.
- Full-width forms and meal rows.
- Touch targets at least 44 × 44 px.
- Do not simply shrink the desktop sidebar.

## 5. Public website and homepage

### Header
Logo, navigation, Sign In, primary “Build My Plan” button, mobile menu.

### Hero
Suggested headline: **“Your nutrition, thoughtfully personalized.”**

Supporting copy: “Build practical meal plans around your goals, food preferences, routine, and budget.”

Include:
- One clear primary CTA.
- Secondary “Explore how it works” link.
- Premium, licensed food photography.
- Small feature indicators only; no fabricated user counts, awards, or certifications.

### Homepage sections
1. Hero.
2. How it works: Tell us about you → Build your plan → Adjust and track.
3. Goal selector.
4. Dietary preference selector.
5. Dashboard and meal-plan preview.
6. Recipe discovery preview.
7. Grocery planning preview.
8. AI nutrition assistant preview.
9. Trust, privacy, and data transparency.
10. Genuine testimonials when available; otherwise omit or mark demo content.
11. FAQ.
12. Footer with policies and contact.

Use consistent food photography, natural lighting, and deliberate crops. Do not imply an image is an exact representation of a user's meal.

## 6. Onboarding and personalization

Build a multi-step wizard with a visible progress indicator.

Steps:
1. Welcome and explanation.
2. Basic profile and units.
3. General goal and activity preferences.
4. Dietary pattern.
5. Allergies and ingredient exclusions.
6. Cuisine and food preferences.
7. Meal frequency, cooking time, and budget.
8. Review and confirm.

Requirements:
- One logical topic per step.
- Back, Continue, and Save progress.
- Explain optional fields.
- Distinguish allergy, intolerance, dislike, and dietary pattern.
- “Prefer not to say” where suitable.
- Display units beside measurements.
- Allow editing before generation.
- Show a safety notice when professional guidance is needed.
- Never infer a medical condition.

## 7. Dashboard — primary product screen

The dashboard is the main daily-use screen. Establish a clear hierarchy; do not make every metric equally prominent.

### Header
- Time-aware greeting.
- Selected general goal.
- Date selector.
- “View full plan”.
- Primary quick action: “Log food”.

### Daily nutrition summary
- Estimated energy target or range.
- Logged energy.
- Remaining amount, where appropriate.
- Progress ring or horizontal progress indicator.
- Note that values are estimates based on logged data and selected inputs.

### Macronutrient summary
Show Protein, Carbohydrates, Fat, and Fiber when available. Each includes:
- Logged amount.
- Reference target/range.
- Unit and progress.
- Accessible text equivalent.

Do not imply that hitting a macro target determines a person's health or worth.

### Today's meal schedule
Use a vertical timeline or structured list:
- Breakfast.
- Mid-morning snack.
- Lunch.
- Evening snack.
- Dinner.
- Optional additional slot.

Each meal row includes:
- Food thumbnail.
- Meal/recipe name.
- Serving size.
- Estimated energy and macros.
- Prep time.
- Status: planned, logged, completed, skipped.
- Actions: View, Log, Replace.

### Additional dashboard modules
- Water intake quick logger.
- Recent food logs.
- Weekly nutrition trend.
- Optional weight/progress trend.
- Grocery list preview.
- Saved recipes.
- AI insights based only on real available data.
- User-configured reminders.

### Empty states
- No plan: “Create your first meal plan.”
- No food log: “Log a meal to see your daily nutrition.”
- No progress data: “Add a measurement if you'd like to track a trend.”
- No grocery list: “Build a list from your meal plan.”

Never show fabricated user activity in production.

## 8. AI diet generator

Create a focused configuration workspace, not just a chatbot.

Include:
- Goal and plan duration.
- Daily or 7-day plan selector; longer plans only when validated.
- Dietary pattern and exclusions.
- Cuisine preferences.
- Meal frequency.
- Budget and cooking-time controls.
- Profile and restrictions summary.
- Generate button.

### Honest generation states
Ready → Validating preferences → Selecting compatible meals → Calculating nutrition → Checking restrictions → Draft ready / Needs professional review / Failed.

Do not show fake progress percentages.

### Generated plan review
- Day/date tabs.
- Meal timeline.
- Meal details and portions.
- Ingredient list.
- Estimated nutrition and data-quality label.
- Replace meal.
- Save draft.
- Activate only after user confirmation.

### Meal replacement dialog
Show current meal, alternatives, recommendation reason, nutrition comparison, ingredients/allergens, cost and prep time when known, and a confirm action.

Hard restrictions must be enforced by backend validation, not only by UI filters or AI prompts.

## 9. Food diary and tracking

Food diary screen:
- Date selector.
- Meal sections.
- Daily nutrition summary.
- Food search.
- Recent and favorite foods.
- Manual entry.

Add-food flow:
1. Search food.
2. Select approved food record.
3. Choose serving or quantity.
4. Review calculated nutrition.
5. Select meal slot.
6. Add to diary.

Support edit quantity, change meal slot, duplicate, delete, and review history. Clearly label custom/unverified food entries.

## 10. Recipe explorer

### Explorer
- Editorial page heading.
- Search.
- Filter panel/drawer.
- Featured recipe area.
- Responsive recipe grid.
- Sort controls.

### Filters
- Vegetarian, non-vegetarian, vegan, eggetarian, pescatarian.
- Cuisine.
- Meal type.
- Preparation time.
- Budget range.
- Nutrition criteria when supported by data.
- Allergens and excluded ingredients.

### Recipe tile
- Licensed food image.
- Title.
- Cuisine and dietary tags.
- Prep time and servings.
- Estimated nutrition per serving.
- Favorite action.

### Recipe details
- Large image and description.
- Ingredients and quantities.
- Serving scaler.
- Cooking instructions.
- Prep/cook time.
- Calculated nutrition.
- Allergen notes.
- Add to meal plan.
- Add ingredients to grocery list.
- Save recipe.

## 11. Meal planner

Provide:
- Daily view.
- Weekly calendar.
- Optional monthly overview.
- Meal slots for each day.
- Move/copy meals.
- Add custom meal.
- Replace meal.
- Save day as template.
- Print/export plan.

On mobile, use a date strip and one-day-at-a-time meal list rather than a dense desktop calendar.

## 12. Grocery list and budget planner

### Grocery list
- Generate from plan and date range.
- Consolidate matching ingredients carefully.
- Never combine incompatible units.
- Group produce, grains, pulses, dairy, meat/seafood, pantry, and other.
- Show quantities and estimated cost only when data supports it.
- Check-off controls.
- Add/edit/remove items.
- Preserve user edits.

### Budget planner
- Daily, weekly, or monthly budget.
- Estimated recipe/serving cost where available.
- Ingredient alternatives.
- Budget summary.
- Clear estimated-price label and currency/region context.

## 13. Progress and wellness tracking

Optional modules:
- Weight records.
- Body measurements.
- Water intake.
- Workout/activity logs.
- Meal logging consistency.
- Weekly trends.

Tracking must be opt-in. Avoid shaming language, punitive streaks, and pressure to lose weight. Charts must include units, date range, and a text summary. Users can delete records.

## 14. AI nutrition coach

Include:
- Conversation list.
- New conversation.
- Suggested question chips.
- Message composer.
- Response feedback.
- Clear history controls.
- Context indicator explaining which profile/plan information is being used.

The assistant provides general nutrition education and product assistance, not diagnosis or treatment. Show safety guidance and direct clinical concerns to qualified professionals.

## 15. Nutrition tools

Create separate pages for:
- BMI reference calculator.
- BMR estimate.
- TDEE estimate.
- Energy needs estimate.
- Macronutrient distribution.
- Protein estimate.
- Unit conversions.

Each tool shows inputs and units, result, method explanation, limitations, and relevant safety note.

## 16. Admin interface

Use the same brand system, but prioritize clarity and efficient workflows.

Screens:
- Overview/system status.
- User account management.
- Food database CRUD and review queue.
- Recipe CRUD and approval.
- Nutrition data provenance review.
- AI request/error monitoring.
- Content management.
- User feedback.
- Audit logs.

Do not expose private user food diaries or measurements by default. Restrict, justify, and log any privileged access.

## 17. Reusable component library

### Navigation
Desktop sidebar, collapsed sidebar, mobile bottom navigation, top bar, breadcrumbs, account menu.

### Inputs
Text/search input, number input with unit, select, multi-select, radio cards, checkbox, slider with numeric value, date picker, file upload.

### Nutrition
Energy progress ring, macro progress bar, nutrient summary row, meal timeline item, recipe tile, food search result, serving selector, nutrition comparison table, data-provenance badge.

### Feedback
Toast, inline validation, confirmation dialog, loading skeleton, empty state, error state, warning banner, success banner.

### Data visualization
Line chart, bar chart, stacked macro chart, calendar heatmap only when meaningful. Every chart needs an accessible text summary.

## 18. Motion and interaction

Use Framer Motion sparingly:
- Subtle page fade/slide.
- Short modal transition.
- Progress animation on value changes.
- Meal replacement content transition.
- Clear active-navigation transition.
- Non-distracting loading states.

Respect `prefers-reduced-motion`. Avoid scroll hijacking, heavy parallax, and animation that delays actions. Optimize for low-end mobile devices.

## 19. Responsive behavior

Breakpoints:
- Mobile: 360–639 px.
- Tablet: 640–1023 px.
- Desktop: 1024–1279 px.
- Wide: 1280 px and above.

Rules:
- Sidebar becomes bottom navigation/drawer on mobile.
- Dashboard columns collapse into a logical vertical order.
- Charts remain readable; any horizontal scrolling is contained within the chart.
- Tables become stacked detail rows or controlled horizontal regions.
- Dialogs become near-full-screen sheets on small screens.
- Images are responsive and lazy-loaded.
- No page-level horizontal overflow.

## 20. Accessibility

Target WCAG 2.2 AA for key journeys:
- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Accessible form labels and errors.
- Sufficient contrast.
- Screen-reader announcements for status changes.
- Text summaries for charts.
- No color-only status.
- Reduced-motion support.
- Descriptive alt text for meaningful images.
- Empty alt text for decorative images.

## 21. Content and microcopy

Tone: encouraging, clear, non-judgmental, practical, transparent.

Prefer:
- “Your logged intake”
- “Estimated target”
- “Meal plan draft”
- “Try another option”
- “Add a food entry”

Avoid:
- “Bad food”
- “Cheat day”
- “You failed”
- “Burn off what you ate”
- Guaranteed weight-loss claims.
- Unsupported medical claims.

## 22. Nutrition data trust

Every nutrition value must be labeled appropriately:
- Verified database value.
- Calculated from verified ingredients.
- Estimated portion.
- User-entered/unverified.

Show source or estimate notes where relevant. Food-photo estimates are not exact. LLM-generated text must never be the source of nutrient values.

## 23. Design acceptance checklist

- [ ] Uses approved color and typography tokens.
- [ ] Has a clear primary action.
- [ ] Uses spacing consistently.
- [ ] Works at 360 px mobile width.
- [ ] Includes loading, empty, error, and success states.
- [ ] Every button/control has defined behavior.
- [ ] Keyboard focus is visible.
- [ ] Text contrast is sufficient.
- [ ] Respects reduced-motion preferences.
- [ ] Does not show fabricated user data.
- [ ] Nutrition values show source/estimate status.
- [ ] Allergy and dietary constraints are enforced by backend logic.
- [ ] No unsupported medical or outcome claims.

## 24. Instructions for Claude Code

Use this file as the source of truth for the visual design and UX behavior.

Before coding:
1. Inspect the existing repository and framework.
2. Identify reusable components and current routes.
3. Create design tokens as CSS variables or Tailwind theme tokens.
4. Build the responsive application shell and navigation.
5. Build the reusable component library.
6. Implement the public homepage.
7. Implement onboarding.
8. Implement dashboard.
9. Implement AI diet generator and plan review.
10. Implement food diary, recipes, meal planner, and grocery list.
11. Implement progress, nutrition tools, AI coach, and admin screens.
12. Test responsive behavior and accessibility.

Do not build every page as the same card grid. Use the page-specific layouts defined above. Do not create dead buttons or pretend integrations work. Connect actions to real APIs, or clearly mark them as disabled/configuration-required. Use realistic sample content only in clearly marked demo states. Production screens must use real user and database data.

The final result must be polished, consistent, fast, accessible, and easy to understand.
