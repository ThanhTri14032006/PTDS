import { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider, useSelector } from 'react-redux';
import { store } from './store/store';
import type { RootState } from './store/store';
import theme from './theme/theme';
import LoginPage from './components/auth/LoginPage';
import HouseholdListPage from './components/household/HouseholdListPage';
import HouseholdDetailPage from './components/household/HouseholdDetailPage';
import type { Household } from './types/schema';

function AppContent() {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedHousehold, setSelectedHousehold] = useState<Household | null>(null);

  const handleViewDetail = (household: Household) => {
    setSelectedHousehold(household);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedHousehold(null);
  };

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <>
      {currentView === 'list' ? (
        <HouseholdListPage onViewDetail={handleViewDetail} />
      ) : (
        <HouseholdDetailPage onBack={handleBackToList} />
      )}
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </Provider>
  );
}