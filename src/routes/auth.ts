import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';

export const authRouter = Router();

// POST /auth/validate - simply checks token validity
authRouter.post('/auth/validate', requireAuth, (_req, res) => {
  res.json({ valid: true });
});
