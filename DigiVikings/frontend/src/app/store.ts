import { userApi } from 'api/userApi';
import { configureStore } from '@reduxjs/toolkit';
import { api } from 'api/api';
import { sectorApi } from 'api/sectorApi';

export const store = configureStore({
  reducer: {
    [sectorApi.reducerPath]: sectorApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
