import type { NextFunction, Request, Response } from 'express';
import { ZodError, type ZodTypeAny } from 'zod';

export const validate = (schema: ZodTypeAny) => (req: Request, res: Response, next: NextFunction) => {
  const r = schema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Please review the highlighted fields.', details: r.error.flatten().fieldErrors } });
  req.body = r.data;
  next();
};

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ZodError) return res.status(400).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Invalid input.' } });
  console.error(JSON.stringify({ level: 'error', msg: err instanceof Error ? err.message : 'unknown' })); // never log secrets or request bodies
  res.status(500).json({ success: false, error: { code: 'INTERNAL', message: 'Something went wrong. Please try again.' } });
}
