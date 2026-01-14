import { Paper, Box, Typography, Checkbox, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { Task } from '@/api/tasks';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onDeleteClick: (id: number) => void;
  isToggling: boolean;
}

export function TaskItem({ task, onToggleComplete, onDeleteClick, isToggling }: TaskItemProps) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 2,
        opacity: task.completed ? 0.7 : 1,
      }}
    >
      <Checkbox
        checked={task.completed}
        onChange={() => onToggleComplete(task)}
        disabled={isToggling}
        sx={{ mt: 0.5 }}
      />
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography
          variant="h6"
          sx={{
            textDecoration: task.completed ? 'line-through' : 'none',
            wordBreak: 'break-word',
          }}
        >
          {task.title}
        </Typography>
        {task.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 1,
              textDecoration: task.completed ? 'line-through' : 'none',
              wordBreak: 'break-word',
            }}
          >
            {task.description}
          </Typography>
        )}
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Создано: {new Date(task.createdAt).toLocaleString('ru-RU')}
        </Typography>
      </Box>
      <IconButton color="primary" onClick={() => onDeleteClick(task.id)} aria-label="удалить">
        <DeleteIcon />
      </IconButton>
    </Paper>
  );
}
