import { useState, useCallback } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
  Alert,
  CircularProgress,
} from '@mui/material';

interface CreateTaskDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: { title: string; description?: string }) => Promise<void>;
}

export function CreateTaskDialog({ open, onClose, onConfirm }: CreateTaskDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const handleClose = useCallback(() => {
    if (!creating) {
      setTitle('');
      setDescription('');
      setError(null);
      onClose();
    }
  }, [creating, onClose]);

  const handleConfirm = useCallback(async () => {
    if (!title.trim()) {
      setError('Название задачи обязательно');
      return;
    }

    try {
      setError(null);
      setCreating(true);
      await onConfirm({
        title: title.trim(),
        description: description.trim() || undefined,
      });
      setTitle('');
      setDescription('');
      setError(null);
      onClose();
    } catch (err) {
      console.error('Error in CreateTaskDialog:', err);
      setError('Не удалось создать задачу');
    } finally {
      setCreating(false);
    }
  }, [title, description, onConfirm, onClose]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleConfirm();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>Создать новую задачу</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          {error && (
            <Alert severity="error" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}
          <TextField
            autoFocus
            label="Название задачи"
            fullWidth
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={error !== null && !title.trim()}
            onKeyDown={handleKeyDown}
          />
          <TextField
            label="Описание (необязательно)"
            fullWidth
            multiline
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={creating}>
          Отмена
        </Button>
        <Button onClick={handleConfirm} variant="contained" disabled={creating}>
          {creating ? <CircularProgress size={20} /> : 'Создать'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
