import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '../../prisma';

const schema = z.object({
  page: z.string().transform(Number).default('1'),
  perPage: z.string().transform(Number).default('10'),
  search: z.string().optional(),
});

type ValidatedData = z.infer<typeof schema>;

export async function getTasksList(req: Request, res: Response) {
  try {
    const validationResult = schema.safeParse(req.query);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation error',
        details: validationResult.error.errors,
      });
    }

    const { perPage, page, search } = validationResult.data as ValidatedData;

    const whereCondition = {
      ...(search
        ? {
            title: {
              contains: search,
              mode: 'insensitive' as const,
            },
          }
        : {}),
    };

    const [tasks, totalCount] = await Promise.all([
      prisma.task.findMany({
        where: whereCondition,
        take: perPage,
        skip: (page - 1) * perPage,
        orderBy: [
          {
            createdAt: 'desc',
          },
          {
            id: 'desc',
          },
        ],
      }),
      prisma.task.count({
        where: whereCondition,
      }),
    ]);

    res.json({
      items: tasks,
      totalPages: Math.ceil(totalCount / perPage),
      count: totalCount,
      page,
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
}
