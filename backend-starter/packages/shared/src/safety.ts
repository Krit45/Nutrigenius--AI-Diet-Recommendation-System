import type { Profile } from './types.js';

export interface SafetyResult { ok: boolean; messages: string[] }

/** Safety gate. Must run before any target or plan is produced. */
export function assessSafety(p: Profile): SafetyResult {
  const m: string[] = [];
  if (!Number.isFinite(p.age) || p.age < 18) m.push('NutriGenius is for adults aged 18 and over. Please ask a parent and a doctor or dietitian for guidance.');
  if (p.flags?.pregnantOrBreastfeeding) m.push('Automatic plans are not provided during pregnancy or breastfeeding. Please follow your clinician or registered dietitian.');
  if (p.flags?.medicalDiet) m.push('Automatic plans are not provided when you follow a medical or therapeutic diet. Please follow your clinician or registered dietitian.');
  if (p.flags?.eatingDisorderConcern) m.push('Automatic plans are not provided when there is an eating disorder concern. Please speak with a qualified professional.');
  return { ok: m.length === 0, messages: m };
}

export function validateRanges(p: Profile): string[] {
  const e: string[] = [];
  if (!(p.age >= 18 && p.age <= 90)) e.push('Age must be between 18 and 90.');
  if (!(p.heightCm >= 120 && p.heightCm <= 230)) e.push('Height must be between 120 and 230 cm.');
  if (!(p.weightKg >= 30 && p.weightKg <= 250)) e.push('Weight must be between 30 and 250 kg.');
  return e;
}
