// src/routes/SectorsIndex.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetSectorTreeQuery, useDeleteSectorMutation } from 'api/sectorApi';
import SectorList from 'components/SectorList'; // ✅ adjust the import based on your structure
import {
  Stack,
  Typography,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material';

export default function Sectors() {
  const navigate = useNavigate();

  const { data: sectors, isLoading, error } = useGetSectorTreeQuery();
  const [deleteSector] = useDeleteSectorMutation();

  const handleDelete = async (id: number) => {
    try {
      await deleteSector(id).unwrap();
      // optionally show a toast here if you want
    } catch (err) {
      console.error('Failed to delete sector:', err);
    }
  };

  const handleEdit = (id: number) => {
    navigate(`/sectors/${id}/edit`);
  };

  if (isLoading) return <CircularProgress />;

  if (error)
    return (
      <Alert severity="error">
        Failed to load sectors. Please try again later.
      </Alert>
    );

  return (
    <Stack spacing={2}>
      <Typography variant="h4" gutterBottom>
        Sectors
      </Typography>

      <Button variant="contained" onClick={() => navigate('/sectors/new')}>
        Add New Sector
      </Button>

      <SectorList
        sectors={sectors || []}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </Stack>
  );
}
