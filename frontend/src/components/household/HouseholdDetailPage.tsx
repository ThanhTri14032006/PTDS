import { useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Stack,
  Typography,
  IconButton
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownload';
import { useDispatch, useSelector } from 'react-redux';
import { openAddMemberModal, openDeleteDialog } from '../../store/uiSlice';
import AppHeader from '../layout/AppHeader';
import AddMemberModal from './AddMemberModal';
import ConfirmDialog from '../dialogs/ConfirmDialog';
import { useDeleteMemberMutation } from '../../store/api';
import type { RootState } from '../../store/store';

interface HouseholdDetailPageProps {
  onBack: () => void;
}

export default function HouseholdDetailPage({ onBack }: HouseholdDetailPageProps) {
  const dispatch = useDispatch();
  const selectedHousehold = useSelector((state: RootState) => state.household.selectedHousehold);
  const isDeleteDialogOpen = useSelector((state: RootState) => state.ui.isDeleteDialogOpen);
  const selectedMemberId = useSelector((state: RootState) => state.ui.selectedMemberId);
  const [deleteMember] = useDeleteMemberMutation();

  const handleDeleteMember = async () => {
    if (selectedHousehold && selectedMemberId) {
      try {
        await deleteMember({
          householdId: selectedHousehold.id,
          memberId: selectedMemberId
        }).unwrap();
      } catch (error) {
        console.error('Failed to delete member:', error);
      }
    }
  };

  if (!selectedHousehold) {
    return null;
  }

  return (
    <Box>
      <AppHeader title={`HỘ: ${selectedHousehold.headOfHouseholdName.toUpperCase()}`} />
      <Box sx={{ p: 3 }}>
        <Paper sx={{ p: 3 }}>
          <Stack direction="row" spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={onBack}
            >
              Danh sách
            </Button>
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                color="success"
                startIcon={<FileDownloadOutlinedIcon />}
              >
                Xuất excel
              </Button>
              <Button
                variant="contained"
                color="primary"
                onClick={() => dispatch(openAddMemberModal())}
              >
                Thêm mới
              </Button>
            </Stack>
          </Stack>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>STT</TableCell>
                <TableCell>Thành viên</TableCell>
                <TableCell>CCCD</TableCell>
                <TableCell>Quan hệ với chủ hộ</TableCell>
                <TableCell>Chủ hộ</TableCell>
                <TableCell>Hành động</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {selectedHousehold.members.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    Chưa có thành viên
                  </TableCell>
                </TableRow>
              ) : (
                selectedHousehold.members.map((member, index) => (
                  <TableRow key={member.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{member.name}</TableCell>
                    <TableCell>{member.cccd}</TableCell>
                    <TableCell>{member.relationship}</TableCell>
                    <TableCell>{member.isHead ? 'Chủ hộ' : 'Con'}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small" color="primary">
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => dispatch(openDeleteDialog(member.id))}
                        >
                          <DeleteOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Paper>
      </Box>
      
      <AddMemberModal />
      <ConfirmDialog
        open={isDeleteDialogOpen}
        title="Xác nhận xóa thành viên"
        message="Thành viên sẽ bị xóa khỏi hộ cư trú"
        onClose={() => dispatch(openDeleteDialog(''))}
        onConfirm={handleDeleteMember}
        confirmText="Xác nhận"
      />
    </Box>
  );
}