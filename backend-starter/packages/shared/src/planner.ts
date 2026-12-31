import { FOODS } from './foods.js';
import { MEALS } from './meals.js';
import { calcTargets, mealNutrition } from './nutrition.js';
import { assessSafety, validateRanges } from './safety.js';
import type { Category, Diet, MealDef, PlanResult, PlannedMeal, Profile } from './types.js';

export const ALLOWED: Record<Diet, Category[]> = {
  vegan: ['plant'], vegetarian: ['plant', 'dairy'], eggetarian: ['plant', 'dairy', 'egg'],
  pescatarian: ['plant', 'dairy', 'egg', 'fish'], 'non-vegetarian': ['plant', 'dairy', 'egg', 'fish', 'meat'],
};
const SHARE = [0.25, 0.12, 0.35, 0.28];
const SERVINGS = [0.5, 0.75, 1, 1.25, 1.5, 2];

/** Hard-constraint check. Unknown allergen data excludes the food for anyone with an allergy. */
export function isMealSafe(meal: MealDef, p: Pick<Profile, 'diet' | 'allergies'>): boolean {
  return meal.items.every((it) => {
    const f = FOODS[it.foodId];
    if (!f) return false;
    if (!ALLOWED[p.diet].includes(f.category)) return false;
    if (p.allergies.length > 0 && !f.allergenDataComplete) return false;
    return !f.allergens.some((a) => p.allergies.includes(a));
  });
}

function bestServings(meal: MealDef, targetKcal: number) {
  let best = { servings: 1, err: Infinity };
  for (const s of SERVINGS) {
    const err = Math.abs(mealNutrition(meal, s).kcal - targetKcal);
    if (err < best.err) best = { servings: s, err };
  }
  return best;
}

/** Closest safe alternatives for a slot. The caller must ask the user to confirm before changing a plan. */
export function alternativesFor(slot: 0 | 1 | 2 | 3, currentId: string, p: Profile, kcalTarget: number): PlannedMeal[] {
  const cur = MEALS.find((m) => m.id === currentId);
  const curK = cur ? mealNutrition(cur, 1).kcal : kcalTarget * SHARE[slot]!;
  return MEALS.filter((m) => m.slot === slot && m.id !== currentId && isMealSafe(m, p))
    .map((m) => { const b = bestServings(m, kcalTarget * SHARE[slot]!); return { mealId: m.id, servings: b.servings, nutrition: mealNutrition(m, b.servings) }; })
    .sort((a, b) => Math.abs(a.nutrition.kcal - curK) - Math.abs(b.nutrition.kcal - curK));
}

export function generatePlan(p: Profile, days = 7): PlanResult {
  const safety = assessSafety(p);
  if (!safety.ok) return { ok: false, reason: 'safety', messages: safety.messages };
  const range = validateRanges(p);
  if (range.length) return { ok: false, reason: 'invalid_input', messages: range };
  const targets = calcTargets(p);
  const used = new Map<string, number>();
  const out: PlannedMeal[][] = [];
  for (let d = 0; d < days; d++) {
    const day: PlannedMeal[] = [];
    for (const slot of [0, 1, 2, 3] as const) {
      const pool = MEALS.filter((m) => m.slot === slot && isMealSafe(m, p));
      if (!pool.length) return { ok: false, reason: 'no_safe_meals', messages: ['No approved meals satisfy every restriction for one meal slot. A dietitian can help with a plan this specific.'] };
      let pick: { m: MealDef; s: number; e: number } | null = null;
      for (const m of pool) {
        const b = bestServings(m, targets.kcal * SHARE[slot]!);
        const e = b.err + (used.get(m.id) ?? 0) * 45;
        if (!pick || e < pick.e) pick = { m, s: b.servings, e };
      }
      used.set(pick!.m.id, (used.get(pick!.m.id) ?? 0) + 1);
      day.push({ mealId: pick!.m.id, servings: pick!.s, nutrition: mealNutrition(pick!.m, pick!.s) });
    }
    out.push(day);
  }
  const notes = ['Targets are estimates (about +/-10%), not medical advice.', 'Nutrition values are calculated by the application from food records, never by the AI.'];
  if (targets.clampedToFloor) notes.push('Your target was raised to a minimum floor.');
  return { ok: true, targets, days: out, notes };
}
