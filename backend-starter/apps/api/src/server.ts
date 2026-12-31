import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.js';
import { plansRouter } from './routes/plans.js';
import { errorHandler } from './middleware/errors.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: env.WEB_ORIGIN, credentials: true }));
app.use(express.json({ limit: '50kb' }));
app.use(cookieParser());

app.get('/health', (_req, res) => res.json({ ok: true }));
app.get('/ready', (_req, res) => (mongoose.connection.readyState === 1 ? res.json({ ready: true }) : res.status(503).json({ ready: false })));
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/plans', plansRouter);
app.use(errorHandler);

await mongoose.connect(env.MONGODB_URI);
app.listen(env.PORT, () => console.log(`API listening on ${env.PORT}`));
