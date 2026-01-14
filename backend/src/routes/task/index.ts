import { Router } from 'express';
import { getTasksList } from './get-tasks-list';
import { createTask } from './create-task';
import { updateTask } from './update-task';
import { deleteTask } from './delete-task';

const router = Router();

router.get('/', getTasksList);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

export default router;
