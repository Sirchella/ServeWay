import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import uiReducer from './ui.slice';
import trackingReducer from '@/features/tracking/store/tracking.slice';
import quoteReducer from '@/features/quote/store/quote.slice';
import servicesReducer from '@/features/services/store/services.slice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tracking: trackingReducer,
    quote: quoteReducer,
    services: servicesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Custom typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
