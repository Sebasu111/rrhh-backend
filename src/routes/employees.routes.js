import { Router } from 'express';
import { prisma } from '../prisma.js';

const router = Router();


router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, position, salary, hireDate, status } = req.body;
    const employee = await prisma.employee.create({
      data: {
        firstName, lastName, email, phone, position,
        salary: salary ?? 0,
        hireDate: hireDate ? new Date(hireDate) : undefined,
        status
      }
    });
    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.get('/', async (_req, res) => {
  const employees = await prisma.employee.findMany({
    include: { project: true }
  });
  res.json(employees);
});


router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const employee = await prisma.employee.findUnique({
    where: { id },
    include: { project: true }
  });
  if (!employee) return res.status(404).json({ error: 'Empleado no encontrado' });
  res.json(employee);
});


router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { firstName, lastName, email, phone, position, salary, hireDate, status } = req.body;

    const updated = await prisma.employee.update({
      where: { id },
      data: {
        firstName, lastName, email, phone, position,
        salary,
        hireDate: hireDate ? new Date(hireDate) : undefined,
        status
      }
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.employee.delete({ where: { id } });
  res.status(204).send();
});



router.post('/:id/assign', async (req, res) => {
  try {
    const employeeId = Number(req.params.id);
    const { projectId } = req.body;
    // Verifica que exista el proyecto
    const project = await prisma.project.findUnique({ where: { id: Number(projectId) } });
    if (!project) return res.status(404).json({ error: 'Proyecto no encontrado' });

    const updated = await prisma.employee.update({
      where: { id: employeeId },
      data: { projectId: Number(projectId) },
      include: { project: true }
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.post('/:id/unassign', async (req, res) => {
  try {
    const employeeId = Number(req.params.id);
    const updated = await prisma.employee.update({
      where: { id: employeeId },
      data: { projectId: null },
      include: { project: true }
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
