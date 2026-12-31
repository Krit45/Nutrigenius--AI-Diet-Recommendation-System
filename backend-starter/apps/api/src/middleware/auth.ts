import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export interface AuthedRequest extends Request { auth?: { userId: string; roles: string[] } }

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.startsWith('Bearer ') ? req.headers.authorization.slice(7) : undefined;
  if (!token) return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Please sign in.' } });
  try {
    const p = jwt.verify(token, env.JWT_ACCESS_SECRET) as { sub: string; roles: string[] };
    req.auth = { userId: p.sub, roles: p.roles };
    next();
  } catch {
    res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Your session has expired. Please sign in again.' } });
  }
}

export const requireRole = (...roles: string[]) => (req: AuthedRequest, res: Response, next: NextFunction) =>
  req.auth?.roles.some((r) => roles.includes(r)) ? next() : res.status(403).json({ success: false, error: { code: 'FORBIDDEN', message: 'You do not have access to this resource.' } });
