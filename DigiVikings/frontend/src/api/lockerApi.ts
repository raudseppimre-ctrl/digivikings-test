import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Locker {
  id: number;
  name: string;
  timezone: string;
}

export const lockerApi = createApi({
  reducerPath: 'lockerApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  }),
  tagTypes: ['Lockers'],
  endpoints: (builder) => ({
    getLockers: builder.query<Locker[], void>({
      query: () => '/lockers',
      providesTags: ['Lockers'],
    }),

    updateLocker: builder.mutation<
      void,
      { id: number; data: { name: string; timezone: string } }
    >({
      query: ({ id, data }) => ({
        url: `/lockers/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Lockers'],
    }),
    getEventCounts: builder.query<
      number[],
      { id: number; date: string; type: string }
    >({
      query: ({ id, date, type }) =>
        `/lockers/${id}/events?date=${date}&type=${type}`,
      keepUnusedDataFor: 1,
    }),
  }),
});

export const {
  useGetLockersQuery,
  useGetEventCountsQuery,
  useUpdateLockerMutation,
} = lockerApi;
