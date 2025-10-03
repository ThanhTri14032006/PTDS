import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import householdReducer from './householdSlice';
import uiReducer from './uiSlice';
import { householdApi } from './api';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    household: householdReducer,
    ui: uiReducer,
    [householdApi.reducerPath]: householdApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(householdApi.middleware)
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;