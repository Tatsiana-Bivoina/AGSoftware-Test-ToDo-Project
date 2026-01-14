import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../../prisma';

const schema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  completed: z.boolean().optional().default(false),
});

type ValidatedData = z.infer<typeof schema>;

export async function createTask(req: Request, res: Response) {
  try {
    const validationResult = schema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation error',
        details: validationResult.error.errors,
      });
    }

    const { title, description, completed } = validationResult.data as ValidatedData;

    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        completed: completed || false,
      },
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
}
