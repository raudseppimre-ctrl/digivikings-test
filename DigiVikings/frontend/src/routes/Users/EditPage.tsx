import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetSectorTreeQuery } from 'api/sectorApi';
import {
  useSaveUserSectorsMutation,
  useGetUserSectorsQuery,
} from 'api/userApi';
import SectorSelectionForm from 'components/SectorSelectionForm';
import { Stack, CircularProgress, Alert } from '@mui/material';

export default function UserEditPage() {
  const { username } = useParams<{ username: string }>();
  const navigate = useNavigate();
  const isEditMode = !!username;
  const timestamp = Date.now();
  const { data: sectors, isLoading, error } = useGetSectorTreeQuery();
  const { data: user, isLoading: isUserLoading } = useGetUserSectorsQuery(
    `${username}?_=${timestamp}`,
    {
      skip: !isEditMode,
      refetchOnReconnect: true,
      refetchOnFocus: true,
      refetchOnMountOrArgChange: true,
    }
  );

  const [saveUserSectors] = useSaveUserSectorsMutation();

  const handleSave = async (
    usernameToSave: string,
    selectedSectorIds: number[]
  ) => {
    try {
      await saveUserSectors({
        username: usernameToSave,
        sectorIds: selectedSectorIds,
      }).unwrap();
      navigate('/users');
    } catch (err) {
      console.error('Failed to save user:', err);
    }
  };

  if (isLoading || (isEditMode && isUserLoading)) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">Failed to load sectors.</Alert>;
  }

  return (
    <Stack spacing={2}>
      <SectorSelectionForm
        sectors={sectors || []}
        onSave={handleSave}
        initialUsername={user?.username || ''}
        initialSelectedSectorIds={user?.sectors.map((s) => s.id) || []}
      />
    </Stack>
  );
}
