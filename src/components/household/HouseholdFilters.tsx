import { Paper, Stack, TextField, Select, MenuItem, Button, FormControl, InputLabel } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters, clearFilters } from '../../store/householdSlice';
import type { RootState } from '../../store/store';

export default function HouseholdFilters() {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.household.filters);

  const handleFilterChange = (field: string, value: string) => {
    dispatch(setFilters({ [field]: value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Stack direction="row" spacing={2} flexWrap="wrap">
        <TextField
          label="Tên chủ hộ"
          value={filters.name}
          onChange={(e) => handleFilterChange('name', e.target.value)}
          size="small"
          sx={{ minWidth: 200, flex: 1 }}
        />
        
        <TextField
          label="CCCD"
          value={filters.cccd}
          onChange={(e) => handleFilterChange('cccd', e.target.value)}
          size="small"
          sx={{ minWidth: 200, flex: 1 }}
        />
        
        <TextField
          label="SBT"
          value={filters.sbt}
          onChange={(e) => handleFilterChange('sbt', e.target.value)}
          size="small"
          sx={{ minWidth: 200, flex: 1 }}
        />
        
        <FormControl size="small" sx={{ minWidth: 200, flex: 1 }}>
          <InputLabel>Ấp</InputLabel>
          <Select
            value={filters.hamlet}
            onChange={(e) => handleFilterChange('hamlet', e.target.value)}
            label="Ấp"
          >
            <MenuItem value="">Tất cả</MenuItem>
            <MenuItem value="Ấp 1">Ấp 1</MenuItem>
            <MenuItem value="Ấp 2">Ấp 2</MenuItem>
            <MenuItem value="Ấp 3">Ấp 3</MenuItem>
          </Select>
        </FormControl>
        
        <TextField
          label="Địa chỉ"
          value={filters.address}
          onChange={(e) => handleFilterChange('address', e.target.value)}
          size="small"
          sx={{ minWidth: 200, flex: 1 }}
        />
        
        <Stack direction="row" spacing={1} alignItems="center">
          <Button variant="outlined" onClick={handleClearFilters}>
            Xóa lọc
          </Button>
          <Button variant="contained" startIcon={<SearchIcon />}>
            TÌM
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}