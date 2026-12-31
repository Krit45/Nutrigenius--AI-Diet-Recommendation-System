# UX / UI Design Specification

## 1. Experience direction
A premium, calm, editorial wellness product. Use warm neutrals, forest green, natural food photography, clear typography, and data visualizations that feel informative rather than clinical.

## 2. Brand system
Suggested palette:
- Forest: #183F35
- Deep forest: #102D26
- Sage: #819A82
- Warm accent: #D8AD72
- Background: #F6F7F2
- Surface: #FFFFFF
- Text: #19251F
- Muted text: #7D8981
- Border: #E5EAE3
- Error: accessible dark red
- Success: accessible green

Typography:
- Manrope or Plus Jakarta Sans for UI.
- Optional restrained serif for editorial hero headings.
- Establish type scale, line height, and weight tokens.

## 3. Layout principles
- Use an 8px spacing system.
- Set consistent content max-widths.
- Use whitespace to separate information.
- Avoid putting every item in a card.
- Use cards only when they create a meaningful grouping.
- Use clear labels and visible units.
- Use charts with text summaries and accessible legends.
- Use real, licensed food photography; do not hotlink random images.

## 4. Navigation
Public navigation:
Home, How it works, Explore diets, Recipes, Nutrition tools, Pricing, Sign in.

Authenticated desktop navigation:
Overview, My plan, Food diary, Recipes, Meal planner, Grocery list, Progress, AI coach.

Mobile:
Use a compact header and bottom navigation for the most frequent actions. Secondary tools live in a More area.

## 5. Key screens
### Landing page
- Hero with clear value proposition and primary CTA.
- How it works.
- Dietary preference examples.
- Goal-based examples.
- Sample meal plan with clearly labeled illustrative data.
- Product feature sections.
- FAQ and footer.

### Onboarding
- One topic per step.
- Progress indicator.
- Save and continue.
- Back/edit.
- Plain-language explanations.
- Units displayed beside every measurement.
- Explain why optional data is requested.
- Review page before generation.

### Dashboard
- Welcome and selected goal.
- Today's plan and meal status.
- Daily nutrition totals with target ranges.
- Quick log action.
- Grocery reminder.
- Recent trends.
- No fake data; use useful empty states.

### Meal plan
- Daily and weekly views.
- Meal details, portions, ingredient list, prep time.
- Estimated nutrition and data source note.
- Replace action with comparison.
- Confirm changes before saving.

### Food diary
- Search, recent items, favorites, custom entry.
- Serving and quantity controls.
- Clear add/edit/delete feedback.

### AI coach
- Clear statement that it provides general information, not medical care.
- Suggested prompts.
- Conversation history controls.
- Report response action.

## 6. Components
Buttons, inputs, selects, multi-select chips, radio cards, checkboxes, tabs, dialogs, toasts, skeletons, charts, nutrition bars, meal rows, recipe tiles, filter panels, empty states, error states, pagination, date picker, unit selector.

## 7. Interaction requirements
- Every action has loading, success, and failure feedback.
- Destructive actions require confirmation.
- Forms preserve entered values after recoverable errors.
- Avoid hover-only controls.
- Use focus-visible styles.
- Respect prefers-reduced-motion.
- Keep animation subtle and purposeful.

## 8. Responsive breakpoints
Use Tailwind defaults or document a consistent custom system:
- Small: 360–639px
- Medium: 640–1023px
- Large: 1024–1279px
- XL: 1280px+

## 9. Accessibility
- WCAG 2.2 AA target.
- Keyboard-operable navigation and dialogs.
- Semantic headings and landmarks.
- Form labels and helpful errors.
- Contrast checked for text and charts.
- Screen-reader summaries for chart data.
- Do not rely on color alone.
