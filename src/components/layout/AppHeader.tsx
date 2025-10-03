import { AppBar, Toolbar, Typography, Select, MenuItem, Button, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import type { RootState } from '../../store/store';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main
}));

interface AppHeaderProps {
  title: string;
}

export default function AppHeader({ title }: AppHeaderProps) {
  const [language, setLanguage] = useState('vi');
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <StyledAppBar position="sticky">
      <Toolbar>
        <Typography variant="h2" sx={{ flexGrow: 1, color: 'white' }}>
          {title}
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <Select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            size="small"
            sx={{ 
              backgroundColor: 'white',
              minWidth: 120
            }}
          >
            <MenuItem value="vi">Tiếng Việt</MenuItem>
            <MenuItem value="en">English</MenuItem>
          </Select>
          <Typography variant="body1" sx={{ color: 'white' }}>
            {user?.username}
          </Typography>
          <Button 
            variant="contained" 
            color="inherit" 
            onClick={handleLogout}
            sx={{ color: 'primary.main' }}
          >
            Đăng xuất
          </Button>
        </Stack>
      </Toolbar>
    </StyledAppBar>
  );
}