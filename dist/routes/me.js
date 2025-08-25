import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { prisma } from '../lib/prisma.js';
export const meRouter = Router();
meRouter.get('/me', requireAuth, async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    res.json({ user });
});
meRouter.patch('/me', requireAuth, async (req, res) => {
    const { name, title, company, industry, interests, avatarUrl } = req.body || {};
    const user = await prisma.user.upsert({
        where: { id: req.user.id },
        update: { name, title, company, industry, interests, avatarUrl },
        create: { id: req.user.id, email: req.user.email || '', name, title, company, industry, interests, avatarUrl },
    });
    res.json({ user });
});
