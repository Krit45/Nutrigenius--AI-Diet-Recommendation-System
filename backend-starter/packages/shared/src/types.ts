export type Category = 'plant' | 'dairy' | 'egg' | 'fish' | 'meat';
export type Diet = 'vegan' | 'vegetarian' | 'eggetarian' | 'pescatarian' | 'non-vegetarian';
export type Allergen = 'dairy' | 'gluten' | 'peanut' | 'tree nut' | 'egg' | 'fish' | 'soy';
export type Goal = 'gentle_loss' | 'balanced' | 'build_muscle';
export type Verification = 'starter_unreviewed' | 'reviewed' | 'approved';

export interface Food {
  id: string;
  name: string;
  category: Category;
  /** Per 100 g as prepared. */
  per100g: { kcal: number; protein: number; carbs: number; fat: number; fiber: number };
  allergens: Allergen[];
  /** If false, allergen content is unknown and the food is excluded for anyone with an allergy. */
  allergenDataComplete: boolean;
  source: string;
  verification: Verification;
}
export interface MealDef {
  id: string;
  name: string;
  slot: 0 | 1 | 2 | 3;
  prepMinutes: number;
  items: { foodId: string; grams: number }[];
}
export interface Nutrition { kcal: number; protein: number; carbs: number; fat: number; fiber: number }
export interface SafetyFlags {
  pregnantOrBreastfeeding?: boolean;
  medicalDiet?: boolean;
  eatingDisorderConcern?: boolean;
}
export interface Profile {
  age: number;
  sex: 'm' | 'f';
  heightCm: number;
  weightKg: number;
  activity: 1.2 | 1.375 | 1.55 | 1.725;
  goal: Goal;
  diet: Diet;
  allergies: Allergen[];
  flags?: SafetyFlags;
}
export interface PlannedMeal { mealId: string; servings: number; nutrition: Nutrition }
export interface Targets {
  formula: 'mifflin-st-jeor-v1';
  bmr: number; maintenanceKcal: number; kcal: number;
  proteinG: number; carbsG: number; fatG: number;
  clampedToFloor: boolean;
}
export type PlanResult =
  | { ok: true; targets: Targets; days: PlannedMeal[][]; notes: string[] }
  | { ok: false; reason: 'safety' | 'no_safe_meals' | 'invalid_input'; messages: string[] };
