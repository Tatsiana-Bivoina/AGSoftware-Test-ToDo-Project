import { z } from 'zod';

export const TaskSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string().nullable(),
  completed: z.boolean(),
  createdAt: z.string(),
});

export const TasksResponseSchema = z.object({
  items: z.array(TaskSchema),
  totalPages: z.number(),
  count: z.number(),
  page: z.number(),
});

export const CreateTaskDataSchema = z.object({
  title: z.string().min(1, 'Название задачи обязательно'),
  description: z.string().optional(),
  completed: z.boolean().optional(),
});

export const UpdateTaskDataSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  completed: z.boolean().optional(),
});

export type Task = z.infer<typeof TaskSchema>;
export type TasksResponse = z.infer<typeof TasksResponseSchema>;
export type CreateTaskData = z.infer<typeof CreateTaskDataSchema>;
export type UpdateTaskData = z.infer<typeof UpdateTaskDataSchema>;

export interface TaskParams {
  page?: number;
  perPage?: number;
  search?: string;
}
