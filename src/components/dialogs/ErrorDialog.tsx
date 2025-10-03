import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import ErrorOutlinedIcon from '@mui/icons-material/ErrorOutlined';
import { styled } from '@mui/material/styles';

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: theme.palette.error.main
}));

interface ErrorDialogProps {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
  onRetry?: () => void;
}

export default function ErrorDialog({ open, title, message, onClose, onRetry }: ErrorDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <StyledDialogTitle>
        <ErrorOutlinedIcon />
        {title}
      </StyledDialogTitle>
      <DialogContent>
        <Typography variant="body1">{message}</Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="secondary">
          {onRetry ? 'Hủy' : 'Đóng'}
        </Button>
        {onRetry && (
          <Button onClick={onRetry} variant="contained" color="primary">
            Thử lại
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}