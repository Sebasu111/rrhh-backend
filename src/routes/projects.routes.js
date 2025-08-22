import { Router } from 'express';
import { prisma } from '../prisma.js';
import { ensurePercent, ensureDates } from '../validators.js';

const router = Router();


router.post('/', async (req, res) => {
  try {
    const { name, description, startDate, endDate, percentComplete, status } = req.body;
    ensureDates(startDate, endDate);
    const percent = ensurePercent(percentComplete ?? 0);

    const project = await prisma.project.create({
      data: { name, description, startDate: new Date(startDate), endDate: endDate ? new Date(endDate) : null, percentComplete: percent, status }
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.get('/', async (_req, res) => {
  const projects = await prisma.project.findMany({
    include: { employees: true }
  });
  res.json(projects);
});


router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({
    where: { id },
    include: { employees: true }
  });
  if (!project) return res.status(404).json({ error: 'Proyecto no encontrado' });
  res.json(project);
});


router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, description, startDate, endDate, percentComplete, status } = req.body;

    if (startDate || endDate) ensureDates(startDate ?? new Date(), endDate);
    if (percentComplete !== undefined) ensurePercent(percentComplete);

    const updated = await prisma.project.update({
      where: { id },
      data: {
        name, description,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate === null ? null : (endDate ? new Date(endDate) : undefined),
        percentComplete,
        status
      }
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
