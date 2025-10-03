import { Box } from '@mui/material';
import AppHeader from '../layout/AppHeader';
import HouseholdFilters from './HouseholdFilters';
import HouseholdTable from './HouseholdTable';
import AddHouseholdModal from './AddHouseholdModal';
import type { Household } from '../../types/schema';

interface HouseholdListPageProps {
  onViewDetail: (household: Household) => void;
}

export default function HouseholdListPage({ onViewDetail }: HouseholdListPageProps) {
  return (
    <Box>
      <AppHeader title="DANH SÁCH HỘ NHÂN KHẨU" />
      <Box sx={{ p: 3 }}>
        <HouseholdFilters />
        <HouseholdTable onViewDetail={onViewDetail} />
      </Box>
      <AddHouseholdModal />
    </Box>
  );
}