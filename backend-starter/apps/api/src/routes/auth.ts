import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import { loginSchema, registerSchema } from '@ng/shared';
import { env } from '../config/env.js';
import { User } from '../models/user.js';
import { validate } from '../middleware/errors.js';

export const authRouter = Router();
authRouter.use(rateLimit({ windowMs: 15 * 60_000, limit: 30, standardHeaders: true, legacyHeaders: false }));

const access = (id: string, roles: string[]) => jwt.sign({ sub: id, roles }, env.JWT_ACCESS_SECRET, { expiresIn: '15m' });

authRouter.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (await User.exists({ email })) return res.status(409).json({ success: false, error: { code: 'EMAIL_TAKEN', message: 'An account with this email already exists.' } });
    const u = await User.create({ email, passwordHash: await bcrypt.hash(password, 12) });
    res.status(201).json({ success: true, data: { accessToken: access(u.id, u.roles) } });
  } catch (e) { next(e); }
});

authRouter.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const u = await User.findOne({ email }).select('+passwordHash');
    const ok = u && u.status === 'active' && (await bcrypt.compare(password, u.passwordHash));
    if (!u || !ok) return res.status(401).json({ success: false, error: { code: 'BAD_CREDENTIALS', message: 'Email or password is incorrect.' } });
    res.json({ success: true, data: { accessToken: access(u.id, u.roles) } });
  } catch (e) { next(e); }
});
// TODO (see docs/ROADMAP.md): email verification, forgot/reset password, refresh-token rotation, account deletion.
