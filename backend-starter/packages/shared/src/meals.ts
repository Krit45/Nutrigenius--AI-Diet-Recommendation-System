import type { MealDef } from './types.js';
type Row = [string, MealDef['slot'], number, [string, number][]];
const rows: Row[] = [
  ['Poha with peanuts', 0, 15, [['poha', 200], ['peanut', 15]]],
  ['Oats porridge with banana', 0, 10, [['oats', 250], ['milk', 150], ['banana', 100]]],
  ['Idli with sambar', 0, 20, [['idli', 150], ['sambar', 200]]],
  ['Egg bhurji with roti', 0, 15, [['egg', 100], ['roti', 60]]],
  ['Tofu scramble with roti', 0, 15, [['tofu', 120], ['roti', 60]]],
  ['Roasted chana and apple', 1, 5, [['chana', 30], ['apple', 120]]],
  ['Curd with banana', 1, 5, [['curd', 150], ['banana', 100]]],
  ['Almonds and apple', 1, 5, [['almond', 20], ['apple', 120]]],
  ['Sprouts chaat', 1, 10, [['sprouts', 150], ['cucumber', 50], ['chana', 20]]],
  ['Boiled eggs', 1, 10, [['egg', 100]]],
  ['Roti, dal, sabzi and curd', 2, 35, [['roti', 80], ['dal', 200], ['sabzi', 100], ['curd', 100]]],
  ['Rajma rice', 2, 40, [['rice', 180], ['rajma', 150], ['cucumber', 50]]],
  ['Chole with roti', 2, 40, [['chole', 200], ['roti', 80], ['cucumber', 50]]],
  ['Fish curry with rice', 2, 35, [['rice', 150], ['fish', 120], ['sabzi', 100]]],
  ['Chicken rice bowl', 2, 30, [['rice', 150], ['chicken', 120], ['sabzi', 100]]],
  ['Veg khichdi with curd', 2, 30, [['khichdi', 250], ['curd', 100]]],
  ['Dal rice', 2, 30, [['rice', 180], ['dal', 200], ['sabzi', 100]]],
  ['Paneer sabzi with roti', 3, 25, [['paneer', 100], ['roti', 60], ['sabzi', 100], ['cucumber', 50]]],
  ['Dal and roti', 3, 25, [['dal', 200], ['roti', 80], ['sabzi', 100]]],
  ['Chicken curry with roti', 3, 30, [['chicken', 120], ['roti', 80], ['sabzi', 100]]],
  ['Tofu stir-fry with roti', 3, 25, [['tofu', 150], ['roti', 60], ['sabzi', 150]]],
  ['Egg bhurji, roti and salad', 3, 20, [['egg', 100], ['roti', 80], ['cucumber', 50]]],
  ['Fish with rice and sabzi', 3, 30, [['fish', 150], ['rice', 100], ['sabzi', 100]]],
];
export const MEALS: MealDef[] = rows.map(([name, slot, prepMinutes, items], i) => ({
  id: `m${String(i + 1).padStart(3, '0')}`, name, slot, prepMinutes,
  items: items.map(([foodId, grams]) => ({ foodId, grams })),
}));
