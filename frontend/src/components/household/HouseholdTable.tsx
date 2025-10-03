import { useState } from 'react';
import {
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Checkbox,
  Button,
  Stack,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  Typography,
  IconButton
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownload';
import { useDispatch, useSelector } from 'react-redux';
import { setPagination, setSelectedHousehold } from '../../store/householdSlice';
import { openAddHouseholdModal } from '../../store/uiSlice';
import { useGetHouseholdsQuery } from '../../store/api';
import { formatDateTime } from '../../utils/formatters';
import type { RootState } from '../../store/store';
import type { Household } from '../../types/schema';

interface HouseholdTableProps {
  onViewDetail: (household: Household) => void;
}

export default function HouseholdTable({ onViewDetail }: HouseholdTableProps) {
  const dispatch = useDispatch();
  const { filters, pagination } = useSelector((state: RootState) => state.household);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  const { data, isLoading } = useGetHouseholdsQuery({
    page: pagination.page,
    rowsPerPage: pagination.rowsPerPage,
    filters
  });

  const households = data?.households || [];
  const totalCount = data?.totalCount || 0;

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(households.map(h => h.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    }
  };

  const handlePageChange = (_: unknown, page: number) => {
    dispatch(setPagination({ page: page - 1 }));
  };

  const handleRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setPagination({ 
      rowsPerPage: parseInt(event.target.value, 10),
      page: 0
    }));
  };

  const handleViewDetail = (household: Household) => {
    dispatch(setSelectedHousehold(household));
    onViewDetail(household);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mb: 2 }}>
        <Button
          variant="contained"
          color="success"
          startIcon={<FileDownloadOutlinedIcon />}
        >
          XUẤT EXCEL
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={() => dispatch(openAddHouseholdModal())}
        >
          THÊM MỚI
        </Button>
      </Stack>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox">
              <Checkbox
                checked={selectedIds.length === households.length && households.length > 0}
                indeterminate={selectedIds.length > 0 && selectedIds.length < households.length}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
            </TableCell>
            <TableCell>Tên chủ hộ</TableCell>
            <TableCell>CCCD</TableCell>
            <TableCell>SBT</TableCell>
            <TableCell>Ấp</TableCell>
            <TableCell>Địa chỉ</TableCell>
            <TableCell>Đăng ký lúc</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={8} align="center">
                Đang tải...
              </TableCell>
            </TableRow>
          ) : households.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} align="center">
                Không có dữ liệu
              </TableCell>
            </TableRow>
          ) : (
            households.map((household) => (
              <TableRow key={household.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selectedIds.includes(household.id)}
                    onChange={(e) => handleSelectOne(household.id, e.target.checked)}
                  />
                </TableCell>
                <TableCell>{household.headOfHouseholdName}</TableCell>
                <TableCell>{household.cccd}</TableCell>
                <TableCell>{household.sbt}</TableCell>
                <TableCell>{household.hamlet}</TableCell>
                <TableCell>{household.address}</TableCell>
                <TableCell>{formatDateTime(household.registrationDate)}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <IconButton 
                      size="small" 
                      color="primary"
                      onClick={() => handleViewDetail(household)}
                    >
                      <EditOutlinedIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error">
                      <DeleteOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2 }}>
        <Typography variant="body2">
          Số kết quả: {totalCount}
        </Typography>
        <Stack direction="row" spacing={2} alignItems="center">
          <FormControl size="small">
            <Select
              value={pagination.rowsPerPage}
              onChange={handleRowsPerPageChange as any}
            >
              <MenuItem value={20}>20</MenuItem>
              <MenuItem value={50}>50</MenuItem>
              <MenuItem value={100}>100</MenuItem>
            </Select>
          </FormControl>
          <Pagination
            count={Math.ceil(totalCount / pagination.rowsPerPage)}
            page={pagination.page + 1}
            onChange={handlePageChange}
            color="primary"
          />
        </Stack>
      </Stack>
    </Paper>
  );
}