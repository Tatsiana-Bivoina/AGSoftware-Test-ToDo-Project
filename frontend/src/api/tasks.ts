import apiClient from './client';
import {
  TaskSchema,
  TasksResponseSchema,
  CreateTaskDataSchema,
  UpdateTaskDataSchema,
  type Task,
  type TasksResponse,
  type CreateTaskData,
  type UpdateTaskData,
  type TaskParams,
} from './schemas';

export type { Task, TasksResponse, CreateTaskData, UpdateTaskData, TaskParams };

export const tasksApi = {
  getList: async (params?: TaskParams): Promise<TasksResponse> => {
    const { data } = await apiClient.get('/tasks', {
      params,
    });
    return TasksResponseSchema.parse(data);
  },

  create: async (taskData: CreateTaskData): Promise<Task> => {
    CreateTaskDataSchema.parse(taskData);
    const { data } = await apiClient.post('/tasks', taskData);
    return TaskSchema.parse(data);
  },

  update: async (id: number, taskData: UpdateTaskData): Promise<Task> => {
    UpdateTaskDataSchema.parse(taskData);
    const { data } = await apiClient.put(`/tasks/${id}`, taskData);
    return TaskSchema.parse(data);
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};
