import { Router } from 'express';
import { alternativesFor, generatePlan, profileInputSchema, type Profile } from '@ng/shared';
import { Plan } from '../models/plan.js';
import { requireAuth, type AuthedRequest } from '../middleware/auth.js';
import { validate } from '../middleware/errors.js';

export const plansRouter = Router();

// Stateless preview: runs the deterministic engine, stores nothing.
plansRouter.post('/preview', validate(profileInputSchema), (req, res) => {
  const r = generatePlan(req.body as Profile);
  if (!r.ok) return res.status(r.reason === 'safety' ? 422 : 400).json({ success: false, error: { code: r.reason.toUpperCase(), message: r.messages.join(' ') } });
  res.json({ success: true, data: r });
});

plansRouter.post('/', requireAuth, validate(profileInputSchema), async (req: AuthedRequest, res, next) => {
  try {
    const r = generatePlan(req.body as Profile);
    if (!r.ok) return res.status(r.reason === 'safety' ? 422 : 400).json({ success: false, error: { code: r.reason.toUpperCase(), message: r.messages.join(' ') } });
    const plan = await Plan.create({ userId: req.auth!.userId, title: '7-day general wellness plan', profileSnapshot: req.body, targets: r.targets, days: r.days });
    res.status(201).json({ success: true, data: { id: plan.id, status: plan.status, ...r } });
  } catch (e) { next(e); }
});

// Ownership is enforced in the query, never by a client-supplied userId.
plansRouter.get('/', requireAuth, async (req: AuthedRequest, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const items = await Plan.find({ userId: req.auth!.userId }).sort({ createdAt: -1 }).skip((page - 1) * 20).limit(20).lean();
    res.json({ success: true, data: items, meta: { page } });
  } catch (e) { next(e); }
});

plansRouter.get('/:id/alternatives/:day/:slot', requireAuth, async (req: AuthedRequest, res, next) => {
  try {
    const plan = await Plan.findOne({ _id: req.params.id, userId: req.auth!.userId }).lean();
    if (!plan) return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Plan not found.' } });
    const day = Number(req.params.day), slot = Number(req.params.slot) as 0 | 1 | 2 | 3;
    const cur = (plan.days as { mealId: string }[][])[day]?.[slot];
    if (!cur || ![0, 1, 2, 3].includes(slot)) return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Unknown day or slot.' } });
    res.json({ success: true, data: alternativesFor(slot, cur.mealId, plan.profileSnapshot as Profile, (plan.targets as { kcal: number }).kcal) });
  } catch (e) { next(e); }
});
