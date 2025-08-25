import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
export const eventsRouter = Router();
eventsRouter.get('/events', requireAuth, async (_req, res) => {
    const events = await prisma.event.findMany({ orderBy: { startDate: 'desc' } });
    res.json({ events });
});
eventsRouter.get('/events/:id', requireAuth, async (req, res) => {
    const event = await prisma.event.findUnique({ where: { id: req.params.id } });
    if (!event)
        return res.status(404).json({ error: 'Not found' });
    res.json({ event });
});
eventsRouter.post('/events', requireAuth, requireRole(['admin', 'organizer']), async (req, res) => {
    const { name, startDate, endDate, branding, pointRules } = req.body || {};
    const event = await prisma.event.create({ data: { name, startDate, endDate, branding, pointRules } });
    res.status(201).json({ event });
});
