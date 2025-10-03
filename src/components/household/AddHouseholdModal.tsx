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
import { closeAddHouseholdModal } from '../../store/uiSlice';
import { useCreateHouseholdMutation } from '../../store/api';
import { ResidenceType, HousingType, Relationship, Gender, Ethnicity, ResidenceStatus } from '../../types/enums';
import type { RootState } from '../../store/store';

export default function AddHouseholdModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state: RootState) => state.ui.isAddHouseholdModalOpen);
  const [createHousehold, { isLoading }] = useCreateHouseholdMutation();

  const [formData, setFormData] = useState({
    residenceType: '',
    housingType: '',
    hamlet: '',
    name: '',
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
    dispatch(closeAddHouseholdModal());
    setFormData({
      residenceType: '',
      housingType: '',
      hamlet: '',
      name: '',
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
    
    try {
      await createHousehold({
        residenceType: formData.residenceType as ResidenceType,
        housingType: formData.housingType as HousingType,
        hamlet: formData.hamlet,
        headOfHousehold: {
          name: formData.name,
          relationship: Relationship.HEAD,
          gender: formData.gender as Gender,
          dateOfBirth: new Date(formData.dateOfBirth),
          cccd: formData.cccd,
          ethnicity: formData.ethnicity as Ethnicity,
          occupation: formData.occupation,
          permanentAddress: formData.permanentAddress,
          currentAddress: formData.currentAddress,
          phoneNumber: formData.phoneNumber,
          residenceStatus: formData.residenceStatus as ResidenceStatus,
          residenceDuration: ''
        }
      }).unwrap();
      
      handleClose();
    } catch (error) {
      console.error('Failed to create household:', error);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          Thêm mới hộ nhân khẩu
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>
      
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3}>
            <FormControl fullWidth>
              <InputLabel>Loại cư trú</InputLabel>
              <Select
                value={formData.residenceType}
                onChange={(e) => handleChange('residenceType', e.target.value)}
                label="Loại cư trú"
                required
              >
                <MenuItem value={ResidenceType.PERMANENT}>{ResidenceType.PERMANENT}</MenuItem>
                <MenuItem value={ResidenceType.TEMPORARY}>{ResidenceType.TEMPORARY}</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Dạng nhà</InputLabel>
              <Select
                value={formData.housingType}
                onChange={(e) => handleChange('housingType', e.target.value)}
                label="Dạng nhà"
                required
              >
                <MenuItem value={HousingType.HOUSE}>{HousingType.HOUSE}</MenuItem>
                <MenuItem value={HousingType.APARTMENT}>{HousingType.APARTMENT}</MenuItem>
                <MenuItem value={HousingType.RENTAL}>{HousingType.RENTAL}</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Ấp</InputLabel>
              <Select
                value={formData.hamlet}
                onChange={(e) => handleChange('hamlet', e.target.value)}
                label="Ấp"
                required
              >
                <MenuItem value="Ấp 1">Ấp 1</MenuItem>
                <MenuItem value="Ấp 2">Ấp 2</MenuItem>
                <MenuItem value="Ấp 3">Ấp 3</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="Họ và tên"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              fullWidth
              required
            />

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