import { Router } from 'express';
import { health } from './health.js';
import { authRouter } from './auth.js';
import { meRouter } from './me.js';
import { eventsRouter } from './events.js';

export const api = Router();
api.use(health);
api.use(authRouter);
api.use(meRouter);
api.use(eventsRouter);
