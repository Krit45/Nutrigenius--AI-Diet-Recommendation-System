import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FOODS } from './foods.js';
import { MEALS } from './meals.js';
import { calcTargets, mealNutrition } from './nutrition.js';
import { assessSafety } from './safety.js';
import { generatePlan, isMealSafe, alternativesFor, ALLOWED } from './planner.js';
import type { Allergen, Diet, Profile } from './types.js';

const base: Profile = { age: 28, sex: 'm', heightCm: 172, weightKg: 70, activity: 1.375, goal: 'balanced', diet: 'vegetarian', allergies: [] };
const DIETS: Diet[] = ['vegan', 'vegetarian', 'eggetarian', 'pescatarian', 'non-vegetarian'];
const ALLERGENS: Allergen[] = ['dairy', 'gluten', 'peanut', 'tree nut', 'egg', 'fish', 'soy'];

test('meal nutrition matches hand-computed fixture (Idli with sambar)', () => {
  const n = mealNutrition(MEALS.find((x) => x.name === 'Idli with sambar')!, 1);
  assert.equal(n.kcal, 1.5 * 130 + 2 * 50);
  assert.equal(n.protein, 1.5 * 4 + 2 * 2.5);
});
test('servings scale linearly', () => {
  const m = MEALS[0]!;
  assert.ok(Math.abs(mealNutrition(m, 2).kcal - mealNutrition(m, 1).kcal * 2) < 0.2);
});
test('unknown food id throws', () => {
  assert.throws(() => mealNutrition({ id: 'x', name: 'x', slot: 0, prepMinutes: 1, items: [{ foodId: 'nope', grams: 1 }] }));
});
test('every meal references known foods', () => {
  for (const m of MEALS) for (const it of m.items) assert.ok(FOODS[it.foodId], `${m.name}: ${it.foodId}`);
});
test('Mifflin-St Jeor fixture', () => {
  const t = calcTargets(base);
  assert.equal(t.bmr, 10 * 70 + 6.25 * 172 - 5 * 28 + 5);
  assert.equal(t.kcal % 50, 0);
});
test('calorie floor is applied and flagged', () => {
  const t = calcTargets({ ...base, sex: 'f', weightKg: 40, heightCm: 150, age: 80, activity: 1.2, goal: 'gentle_loss' });
  assert.equal(t.kcal, 1200);
  assert.equal(t.clampedToFloor, true);
});
test('safety gate blocks minors, pregnancy, medical diet, eating-disorder concern', () => {
  assert.equal(assessSafety({ ...base, age: 17 }).ok, false);
  assert.equal(assessSafety({ ...base, flags: { pregnantOrBreastfeeding: true } }).ok, false);
  assert.equal(assessSafety({ ...base, flags: { medicalDiet: true } }).ok, false);
  assert.equal(assessSafety({ ...base, flags: { eatingDisorderConcern: true } }).ok, false);
  assert.equal(assessSafety(base).ok, true);
});
test('unsafe profiles get a safety refusal, not a plan', () => {
  for (const p of [{ ...base, age: 15 }, { ...base, flags: { medicalDiet: true } }]) {
    const r = generatePlan(p);
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.reason, 'safety');
  }
});
test('out-of-range inputs are rejected', () => {
  const r = generatePlan({ ...base, weightKg: 5 });
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.reason, 'invalid_input');
});
test('every diet x every single allergen: nothing restricted in plans or alternatives', () => {
  for (const diet of DIETS) for (const a of ALLERGENS) {
    const p: Profile = { ...base, diet, allergies: [a] };
    const r = generatePlan(p);
    if (!r.ok) { assert.equal(r.reason, 'no_safe_meals'); continue; }
    for (const day of r.days) for (const pm of day) {
      const meal = MEALS.find((m) => m.id === pm.mealId)!;
      for (const it of meal.items) {
        const f = FOODS[it.foodId]!;
        assert.ok(ALLOWED[diet].includes(f.category), `${diet}: ${f.name}`);
        assert.ok(!f.allergens.includes(a), `${a} in ${meal.name}`);
      }
      for (const alt of alternativesFor(meal.slot, meal.id, p, r.targets.kcal)) {
        assert.ok(isMealSafe(MEALS.find((m) => m.id === alt.mealId)!, p));
      }
    }
  }
});
test('multiple allergies are all respected', () => {
  const p: Profile = { ...base, diet: 'vegan', allergies: ['soy', 'peanut', 'tree nut'] };
  const r = generatePlan(p);
  assert.equal(r.ok, true);
  if (r.ok) for (const d of r.days) for (const pm of d) assert.ok(isMealSafe(MEALS.find((m) => m.id === pm.mealId)!, p));
});
test('refuses (never relaxes) when restrictions leave no safe meal for a slot', () => {
  const r = generatePlan({ ...base, diet: 'vegan', allergies: ['soy', 'peanut', 'tree nut', 'gluten'] });
  assert.equal(r.ok, false);
  if (!r.ok) assert.equal(r.reason, 'no_safe_meals');
});
test('unknown allergen data excludes a food for allergic users only', () => {
  const food = FOODS['chana']!;
  const orig = food.allergenDataComplete;
  food.allergenDataComplete = false;
  try {
    const snack = MEALS.find((m) => m.name === 'Roasted chana and apple')!;
    assert.equal(isMealSafe(snack, { diet: 'vegan', allergies: ['soy'] }), false);
    assert.equal(isMealSafe(snack, { diet: 'vegan', allergies: [] }), true);
  } finally { food.allergenDataComplete = orig; }
});
test('daily kcal lands within 15% of target for a typical profile', () => {
  const r = generatePlan(base);
  assert.ok(r.ok);
  if (r.ok) for (const d of r.days) {
    const k = d.reduce((s, m) => s + m.nutrition.kcal, 0);
    assert.ok(Math.abs(k - r.targets.kcal) / r.targets.kcal < 0.15, `${k} vs ${r.targets.kcal}`);
  }
});
test('meals vary across the week', () => {
  const r = generatePlan(base);
  assert.ok(r.ok);
  if (r.ok) assert.ok(new Set(r.days.flat().map((m) => m.mealId)).size >= 10);
});
