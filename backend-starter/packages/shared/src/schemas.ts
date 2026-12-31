import { z } from 'zod';

export const profileSchema = z.object({
  age: z.number().int().min(18).max(90),
  sex: z.enum(['m', 'f']),
  heightCm: z.number().min(120).max(230),
  weightKg: z.number().min(30).max(250),
  activity: z.union([z.literal(1.2), z.literal(1.375), z.literal(1.55), z.literal(1.725)]),
  goal: z.enum(['gentle_loss', 'balanced', 'build_muscle']),
  diet: z.enum(['vegan', 'vegetarian', 'eggetarian', 'pescatarian', 'non-vegetarian']),
  allergies: z.array(z.enum(['dairy', 'gluten', 'peanut', 'tree nut', 'egg', 'fish', 'soy'])).max(7),
  flags: z.object({
    pregnantOrBreastfeeding: z.boolean().optional(),
    medicalDiet: z.boolean().optional(),
    eatingDisorderConcern: z.boolean().optional(),
  }).optional(),
}).strict();
// Age is validated by the safety gate first so minors get an explanation, not a validation error.
export const profileInputSchema = profileSchema.extend({ age: z.number().int().min(1).max(120) });

export const registerSchema = z.object({
  email: z.string().email().max(254).transform((s) => s.toLowerCase()),
  password: z.string().min(10).max(128),
}).strict();
export const loginSchema = registerSchema;
