import { FOODS } from './foods.js';
import type { MealDef, Nutrition, Profile, Targets } from './types.js';

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Nutrition for a meal, computed only from food records. Throws on unknown food ids. */
export function mealNutrition(meal: MealDef, servings = 1): Nutrition {
  const t: Nutrition = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 };
  for (const it of meal.items) {
    const food = FOODS[it.foodId];
    if (!food) throw new Error(`Unknown food id: ${it.foodId}`);
    const k = (it.grams * servings) / 100;
    t.kcal += food.per100g.kcal * k; t.protein += food.per100g.protein * k;
    t.carbs += food.per100g.carbs * k; t.fat += food.per100g.fat * k; t.fiber += food.per100g.fiber * k;
  }
  return { kcal: r1(t.kcal), protein: r1(t.protein), carbs: r1(t.carbs), fat: r1(t.fat), fiber: r1(t.fiber) };
}

export function sumNutrition(list: Nutrition[]): Nutrition {
  const t = list.reduce((a, n) => ({ kcal: a.kcal + n.kcal, protein: a.protein + n.protein, carbs: a.carbs + n.carbs, fat: a.fat + n.fat, fiber: a.fiber + n.fiber }), { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  return { kcal: r1(t.kcal), protein: r1(t.protein), carbs: r1(t.carbs), fat: r1(t.fat), fiber: r1(t.fiber) };
}

const GOAL_ADJ = { gentle_loss: -0.1, balanced: 0, build_muscle: 0.1 } as const;
const PROTEIN_PER_KG = { gentle_loss: 1.6, balanced: 1.2, build_muscle: 1.8 } as const;

/** Mifflin-St Jeor. An estimate (about +/-10%), not a medical assessment. */
export function calcTargets(p: Profile): Targets {
  const bmr = 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === 'm' ? 5 : -161);
  const maintenance = bmr * p.activity;
  const raw = maintenance * (1 + GOAL_ADJ[p.goal]);
  const floor = p.sex === 'm' ? 1500 : 1200;
  const kcal = Math.round(Math.max(raw, floor) / 50) * 50;
  const proteinG = Math.round(PROTEIN_PER_KG[p.goal] * p.weightKg);
  const fatG = Math.round((kcal * 0.28) / 9);
  const carbsG = Math.max(0, Math.round((kcal - proteinG * 4 - fatG * 9) / 4));
  return { formula: 'mifflin-st-jeor-v1', bmr: Math.round(bmr), maintenanceKcal: Math.round(maintenance / 50) * 50, kcal, proteinG, carbsG, fatG, clampedToFloor: raw < floor };
}
