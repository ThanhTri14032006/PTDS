import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { closeAddMemberModal } from '../../store/uiSlice';
import { useCreateMemberMutation } from '../../store/api';
import { Relationship, Gender, Ethnicity, ResidenceStatus } from '../../types/enums';
import type { RootState } from '../../store/store';

export default function AddMemberModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.isAddMemberModalOpen);
  const selectedHousehold = useSelector((state: RootState) => state.household.selectedHousehold);
  const [createMember, { isLoading }] = useCreateMemberMutation();

  const [formData, setFormData] = useState({
    name: '',
    relationship: '',
    gender: '',
    dateOfBirth: '',
    cccd: '',
    ethnicity: '',
    occupation: '',
    permanentAddress: '',
    currentAddress: '',
    phoneNumber: '',
    residenceStatus: ''
  });

  const handleClose = () => {
    dispatch(closeAddMemberModal());
    setFormData({
      name: '',
      relationship: '',
      gender: '',
      dateOfBirth: '',
      cccd: '',
      ethnicity: '',
      occupation: '',
      permanentAddress: '',
      currentAddress: '',
      phoneNumber: '',
      residenceStatus: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedHousehold) return;
    
    try {
      await createMember({
        householdId: selectedHousehold.id,
        name: formData.name,
        relationship: formData.relationship as Relationship,
        gender: formData.gender as Gender,
        dateOfBirth: new Date(formData.dateOfBirth),
        cccd: formData.cccd,
        ethnicity: formData.ethnicity as Ethnicity,
        occupation: formData.occupation,
        permanentAddress: formData.permanentAddress,
        currentAddress: formData.currentAddress,
        phoneNumber: formData.phoneNumber,
        residenceStatus: formData.residenceStatus as ResidenceStatus
      }).unwrap();
      
      handleClose();
    } catch (error) {
      console.error('Failed to create member:', error);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          Thêm thành viên
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3}>
            <TextField
              label="Họ và tên"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              fullWidth
              required
            />

            <FormControl fullWidth>
              <InputLabel>Quan hệ với chủ hộ</InputLabel>
              <Select
                value={formData.relationship}
                onChange={(e) => handleChange('relationship', e.target.value)}
                label="Quan hệ với chủ hộ"
                required
              >
                <MenuItem value={Relationship.HEAD}>{Relationship.HEAD}</MenuItem>
                <MenuItem value={Relationship.SPOUSE}>{Relationship.SPOUSE}</MenuItem>
                <MenuItem value={Relationship.CHILD}>{Relationship.CHILD}</MenuItem>
                <MenuItem value={Relationship.PARENT}>{Relationship.PARENT}</MenuItem>
                <MenuItem value={Relationship.SIBLING}>{Relationship.SIBLING}</MenuItem>
                <MenuItem value={Relationship.OTHER}>{Relationship.OTHER}</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Giới tính</InputLabel>
              <Select
                value={formData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                label="Giới tính"
                required
              >
                <MenuItem value={Gender.MALE}>{Gender.MALE}</MenuItem>
                <MenuItem value={Gender.FEMALE}>{Gender.FEMALE}</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Ngày sinh"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleChange('dateOfBirth', e.target.value)}
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label="CCCD"
              value={formData.cccd}
              onChange={(e) => handleChange('cccd', e.target.value)}
              fullWidth
              required
            />

            <FormControl fullWidth>
              <InputLabel>Dân tộc</InputLabel>
              <Select
                value={formData.ethnicity}
                onChange={(e) => handleChange('ethnicity', e.target.value)}
                label="Dân tộc"
                required
              >
                <MenuItem value={Ethnicity.KINH}>{Ethnicity.KINH}</MenuItem>
                <MenuItem value={Ethnicity.TDAY}>{Ethnicity.TDAY}</MenuItem>
                <MenuItem value={Ethnicity.THAI}>{Ethnicity.THAI}</MenuItem>
                <MenuItem value={Ethnicity.MUONG}>{Ethnicity.MUONG}</MenuItem>
                <MenuItem value={Ethnicity.KHMER}>{Ethnicity.KHMER}</MenuItem>
                <MenuItem value={Ethnicity.HOA}>{Ethnicity.HOA}</MenuItem>
                <MenuItem value={Ethnicity.OTHER}>{Ethnicity.OTHER}</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Nghề nghiệp"
              value={formData.occupation}
              onChange={(e) => handleChange('occupation', e.target.value)}
              fullWidth
            />

            <TextField
              label="Hộ khẩu thường trú"
              value={formData.permanentAddress}
              onChange={(e) => handleChange('permanentAddress', e.target.value)}
              fullWidth
            />

            <TextField
              label="Nơi ở hiện tại"
              value={formData.currentAddress}
              onChange={(e) => handleChange('currentAddress', e.target.value)}
              fullWidth
            />

            <TextField
              label="Số điện thoại"
              value={formData.phoneNumber}
              onChange={(e) => handleChange('phoneNumber', e.target.value)}
              fullWidth
            />

            <FormControl fullWidth>
              <InputLabel>Trạng thái cư trú</InputLabel>
              <Select
                value={formData.residenceStatus}
                onChange={(e) => handleChange('residenceStatus', e.target.value)}
                label="Trạng thái cư trú"
                required
              >
                <MenuItem value={ResidenceStatus.PRESENT}>{ResidenceStatus.PRESENT}</MenuItem>
                <MenuItem value={ResidenceStatus.ABSENT}>{ResidenceStatus.ABSENT}</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            Hủy
          </Button>
          <Button type="submit" variant="contained" color="primary" disabled={isLoading}>
            Thêm
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}