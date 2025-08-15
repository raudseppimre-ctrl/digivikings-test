import { api } from './api';

export interface User {
  username: string;
  sectors: {
    id: number;
    name: string;
  }[];
}

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ Get all users
    getUsers: builder.query<User[], void>({
      query: () => '/user/sectors',
      providesTags: ['Users'], // ✅ Provides "Users" tag
    }),

    // ✅ Get sectors for a specific user
    getUserSectors: builder.query<User, string>({
      query: (username) => `/user/sectors/${username}`,
      providesTags: (result, error, username) => [
        { type: 'Users', id: username },
      ],
    }),

    // ✅ Save user sectors
    saveUserSectors: builder.mutation<
      User,
      { username: string; sectorIds: number[] }
    >({
      query: ({ username, sectorIds }) => ({
        url: `/user/sectors/${username}`,
        method: 'POST',
        body: sectorIds,
      }),
      invalidatesTags: (result, error, { username }) => [
        { type: 'Users', id: username },
        'Users',
      ],
    }),

    // ✅ Delete a user
    deleteUser: builder.mutation<void, string>({
      query: (username) => ({
        url: `/user/sectors/${username}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, username) => [
        { type: 'Users', id: username },
        'Users',
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetUsersQuery,
  useGetUserSectorsQuery,
  useSaveUserSectorsMutation,
  useDeleteUserMutation,
} = userApi;
