import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../../prisma';

const paramsSchema = z.object({
  id: z.string().transform(Number),
});

const bodySchema = z.object({
  title: z.string().min(1, 'Title is required').optional(),
  description: z.string().optional(),
  completed: z.boolean().optional(),
});

export async function updateTask(req: Request, res: Response) {
  try {
    const paramsResult = paramsSchema.safeParse(req.params);
    const bodyResult = bodySchema.safeParse(req.body);

    if (!paramsResult.success) {
      return res.status(400).json({
        error: 'Validation error',
        details: paramsResult.error.errors,
      });
    }

    if (!bodyResult.success) {
      return res.status(400).json({
        error: 'Validation error',
        details: bodyResult.error.errors,
      });
    }

    const { id } = paramsResult.data;
    const updateData = bodyResult.data;

    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = await prisma.task.update({
      where: { id },
      data: updateData,
    });

    res.json(task);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
}
