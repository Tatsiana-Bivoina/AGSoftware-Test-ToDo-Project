import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Box,
  TextField,
  Button,
  Stack,
  CircularProgress,
  Typography,
  IconButton,
  Alert,
  useMediaQuery,
  useTheme,
  InputAdornment,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { tasksApi, Task } from '@/api/tasks';
import Pagination from '@/components/Pagination';
import { DeleteTaskDialog } from '@/components/DeleteTaskDialog';
import { CreateTaskDialog } from '@/components/CreateTaskDialog';
import { TaskItem } from '@/components/TaskItem';

export function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [togglingTasks, setTogglingTasks] = useState<Set<number>>(new Set());
  const perPage = 5;

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await tasksApi.getList({
        page,
        perPage,
        search: searchQuery || undefined,
      });
      setTasks(response.items);
      setTotalPages(response.totalPages);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Не удалось загрузить задачи');
    } finally {
      setLoading(false);
    }
  }, [page, perPage, searchQuery]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleSearch = useCallback(() => {
    setSearchQuery(search);
    setPage(1);
  }, [search]);

  const handleCreateTaskConfirm = useCallback(
    async (data: { title: string; description?: string }) => {
      try {
        await tasksApi.create(data);
        await fetchTasks();
      } catch (err) {
        console.error('Error creating task:', err);
        setError('Не удалось создать задачу');
        throw err;
      }
    },
    [fetchTasks]
  );

  const handleToggleComplete = useCallback(
    async (task: Task) => {
      const newCompleted = !task.completed;

      setTasks((prevTasks) =>
        prevTasks.map((t) => (t.id === task.id ? { ...t, completed: newCompleted } : t))
      );
      setTogglingTasks((prev) => new Set(prev).add(task.id));

      try {
        await tasksApi.update(task.id, {
          completed: newCompleted,
        });
        await fetchTasks();
      } catch (err) {
        console.error('Error updating task:', err);
        setTasks((prevTasks) =>
          prevTasks.map((t) => (t.id === task.id ? { ...t, completed: task.completed } : t))
        );
        setError('Не удалось обновить задачу');
      } finally {
        setTogglingTasks((prev) => {
          const next = new Set(prev);
          next.delete(task.id);
          return next;
        });
      }
    },
    [fetchTasks]
  );

  const handleDeleteClick = useCallback((id: number) => {
    setTaskToDelete(id);
    setOpenDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (!taskToDelete) return;

    try {
      await tasksApi.delete(taskToDelete);
      setTaskToDelete(null);
      await fetchTasks();
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Не удалось удалить задачу');
      throw err;
    }
  }, [taskToDelete, fetchTasks]);

  const handleCloseDeleteDialog = useCallback(() => {
    setOpenDeleteDialog(false);
    setTaskToDelete(null);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearch('');
    setSearchQuery('');
    setPage(1);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  if (loading && tasks.length === 0) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {error && (
          <Alert severity="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <Box
          sx={{
            display: 'flex',
            gap: 2,
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'stretch' : 'center',
          }}
        >
          <TextField
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Поиск по названию задачи"
            size="small"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
                endAdornment: search ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={handleClearSearch}
                      edge="end"
                      aria-label="очистить поиск"
                    >
                      <ClearIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : undefined,
              },
            }}
          />
          <Button
            variant="contained"
            onClick={handleSearch}
            disabled={loading}
            sx={{ minWidth: isMobile ? '100%' : 120 }}
          >
            Поиск
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{ minWidth: isMobile ? '100%' : 150 }}
          >
            Добавить
          </Button>
        </Box>

        {tasks.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: 'calc(100vh - 300px)',
              textAlign: 'center',
            }}
          >
            <Typography variant="h6" color="text.secondary">
              {searchQuery
                ? 'Задачи не найдены'
                : 'Нет задач. Создайте первую задачу!'}
            </Typography>
          </Box>
        ) : (
          <>
            <Stack spacing={2}>
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onDeleteClick={handleDeleteClick}
                  isToggling={togglingTasks.has(task.id)}
                />
              ))}
            </Stack>

            {totalPages > 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onChange={setPage}
                />
              </Box>
            )}
          </>
        )}
      </Stack>

      <CreateTaskDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onConfirm={handleCreateTaskConfirm}
      />

      <DeleteTaskDialog
        open={openDeleteDialog}
        onClose={handleCloseDeleteDialog}
        onConfirm={handleDeleteConfirm}
      />
    </Container>
  );
}
