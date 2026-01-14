import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../../prisma';

const schema = z.object({
  id: z.string().transform(Number),
});

export async function deleteTask(req: Request, res: Response) {
  try {
    const validationResult = schema.safeParse(req.params);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation error',
        details: validationResult.error.errors,
      });
    }

    const { id } = validationResult.data;

    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await prisma.task.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
}
