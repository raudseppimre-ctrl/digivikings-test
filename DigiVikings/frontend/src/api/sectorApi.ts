import { api } from './api'; // 👈 import shared base

export interface Sector {
  id: number;
  name: string;
  parentId?: number | null; // 👈 Add parentId (optional)
}

export const sectorApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getSectors: builder.query<Sector[], void>({
      query: () => '/sectors',
      providesTags: ['Sectors'],
    }),
    getSector: builder.query<Sector, number>({
      query: (id) => `/sectors/${id}`,
      providesTags: ['Sectors'],
    }),
    createSector: builder.mutation<
      void,
      { name: string; parentId?: number | null }
    >({
      query: (body) => ({
        url: '/sectors',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Sectors'],
    }),
    updateSector: builder.mutation<
      void,
      { id: number; data: { name: string; parentId?: number | null } }
    >({
      query: ({ id, data }) => ({
        url: `/sectors/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Sectors'],
    }),
    deleteSector: builder.mutation<void, number>({
      query: (id) => ({
        url: `/sectors/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Sectors'],
    }),
    getSectorTree: builder.query<Sector[], void>({
      query: () => '/sectors/tree',
      providesTags: ['Sectors'],
    }),
  }),
});

export const {
  useGetSectorsQuery,
  useGetSectorQuery,
  useCreateSectorMutation,
  useUpdateSectorMutation,
  useDeleteSectorMutation,
  useGetSectorTreeQuery,
} = sectorApi;
