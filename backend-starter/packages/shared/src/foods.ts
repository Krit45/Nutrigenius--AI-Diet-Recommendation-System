import type { Food, Category, Allergen } from './types.js';

const SRC = 'Starter values entered by the project team; not yet verified against a licensed composition table';
const f = (id: string, name: string, category: Category, kcal: number, protein: number, carbs: number, fat: number, fiber: number, allergens: Allergen[] = []): Food => ({
  id, name, category, per100g: { kcal, protein, carbs, fat, fiber }, allergens,
  allergenDataComplete: true, source: SRC, verification: 'starter_unreviewed',
});

export const FOODS: Record<string, Food> = Object.fromEntries([
  f('rice', 'Cooked rice', 'plant', 130, 2.7, 28, 0.3, 0.4),
  f('roti', 'Roti', 'plant', 300, 9, 48, 7, 4, ['gluten']),
  f('dal', 'Dal (cooked)', 'plant', 116, 6.8, 17, 2.5, 3),
  f('rajma', 'Rajma (cooked)', 'plant', 127, 8.7, 23, 0.5, 6),
  f('chole', 'Chole (cooked)', 'plant', 164, 8.9, 27, 2.6, 7.6),
  f('sabzi', 'Mixed vegetable sabzi', 'plant', 60, 2, 8, 2.5, 3),
  f('paneer', 'Paneer', 'dairy', 265, 18, 1.2, 20, 0, ['dairy']),
  f('curd', 'Curd', 'dairy', 60, 3.5, 4.7, 3.3, 0, ['dairy']),
  f('milk', 'Milk', 'dairy', 61, 3.2, 4.8, 3.3, 0, ['dairy']),
  f('poha', 'Poha (cooked)', 'plant', 130, 2.5, 25, 2.5, 1.2),
  f('idli', 'Idli', 'plant', 130, 4, 26, 0.5, 1),
  f('sambar', 'Sambar', 'plant', 50, 2.5, 7, 1.5, 2),
  f('oats', 'Oats (cooked)', 'plant', 71, 2.5, 12, 1.5, 1.7, ['gluten']),
  f('khichdi', 'Moong khichdi', 'plant', 100, 3.5, 18, 1.5, 1.5),
  f('chana', 'Roasted chana', 'plant', 370, 20, 60, 5, 17),
  f('sprouts', 'Moong sprouts', 'plant', 30, 3, 6, 0.2, 1.8),
  f('apple', 'Apple', 'plant', 52, 0.3, 14, 0.2, 2.4),
  f('banana', 'Banana', 'plant', 89, 1.1, 23, 0.3, 2.6),
  f('egg', 'Egg (boiled)', 'egg', 155, 13, 1.1, 11, 0, ['egg']),
  f('chicken', 'Chicken (cooked)', 'meat', 165, 31, 0, 3.6, 0),
  f('fish', 'Fish (cooked)', 'fish', 120, 20, 0, 4, 0, ['fish']),
  f('tofu', 'Tofu', 'plant', 76, 8, 1.9, 4.8, 0.3, ['soy']),
  f('peanut', 'Peanuts', 'plant', 567, 26, 16, 49, 8.5, ['peanut']),
  f('almond', 'Almonds', 'plant', 579, 21, 22, 50, 12, ['tree nut']),
  f('cucumber', 'Cucumber', 'plant', 15, 0.7, 3.6, 0.1, 0.5),
].map((x) => [x.id, x]));
