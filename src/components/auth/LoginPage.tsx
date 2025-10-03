import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useDispatch } from 'react-redux';
import { loginSuccess, loginFailure } from '../../store/authSlice';
import { useLoginMutation } from '../../store/api';
import ErrorDialog from '../dialogs/ErrorDialog';

const LoginContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'linear-gradient(135deg, #ff6f61, #de1d23)',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: 'url(https://gitiho.com/caches/p_medium_large//uploads/338054/images/image_32-hinh-nen-powerpoint-trong-dong.jpg)',
    backgroundRepeat: 'repeat',
    opacity: 0.1,
    zIndex: 1
  }
}));

const LoginCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  borderRadius: theme.shape.borderRadius * 2,
  width: '100%',
  maxWidth: 400,
  zIndex: 10,
  position: 'relative'
}));

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ username: false, password: false });
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = {
      username: !username,
      password: !password
    };
    
    setErrors(newErrors);
    
    if (newErrors.username || newErrors.password) {
      return;
    }

    try {
      const result = await login({ username, password }).unwrap();
      
      if (result.success && result.user) {
        dispatch(loginSuccess(result.user));
      } else {
        setErrorMessage(result.error || 'Đăng nhập thất bại');
        setShowError(true);
        dispatch(loginFailure(result.error || 'Đăng nhập thất bại'));
      }
    } catch (error) {
      setErrorMessage('Có lỗi xảy ra. Vui lòng thử lại sau ít phút');
      setShowError(true);
      dispatch(loginFailure('Có lỗi xảy ra'));
    }
  };

  return (
    <LoginContainer>
      <LoginCard elevation={3}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Typography variant="h1" align="center">
              ĐĂNG NHẬP
            </Typography>
            <Typography variant="body2" align="center" color="text.secondary">
              Quản Lý Dữ Liệu Nhân Khẩu
            </Typography>
            
            <TextField
              label="Tài khoản"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setErrors(prev => ({ ...prev, username: false }));
              }}
              error={errors.username}
              helperText={errors.username ? 'KHÔNG được để trống' : ''}
              fullWidth
              required
            />
            
            <TextField
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors(prev => ({ ...prev, password: false }));
              }}
              error={errors.password}
              helperText={errors.password ? 'KHÔNG được để trống' : ''}
              fullWidth
              required
            />
            
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              disabled={isLoading}
            >
              Đăng nhập
            </Button>
          </Stack>
        </form>
      </LoginCard>
      
      <ErrorDialog
        open={showError}
        title="Không thể đăng nhập"
        message={errorMessage}
        onClose={() => setShowError(false)}
        onRetry={handleSubmit}
      />
    </LoginContainer>
  );
}