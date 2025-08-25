import { Router } from 'express';
import { health } from './health';
import { authRouter } from './auth';
import { meRouter } from './me';
import { eventsRouter } from './events';

export const api = Router();
api.use(health);
api.use(authRouter);
api.use(meRouter);
api.use(eventsRouter);
