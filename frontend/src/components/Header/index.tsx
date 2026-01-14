import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';

export function Header() {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: 'primary.main',
      }}
    >
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AssignmentIcon sx={{ color: 'white' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 0, color: 'white' }}>
            Todo App
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
