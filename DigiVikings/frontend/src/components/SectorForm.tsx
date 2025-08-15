import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  useCreateSectorMutation,
  useGetSectorQuery,
  useUpdateSectorMutation,
  useGetSectorTreeQuery,
} from 'api/sectorApi';
import { skipToken } from '@reduxjs/toolkit/query';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import SectorTree from 'components/SectorTree';

export default function SectorForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: sector,
    isLoading,
    error: loadError,
  } = useGetSectorQuery(id ? +id : skipToken);
  const { data: sectors = [] } = useGetSectorTreeQuery();

  const [createSector] = useCreateSectorMutation();
  const [updateSector] = useUpdateSectorMutation();

  const [name, setName] = useState('');
  const [parentId, setParentId] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null); // ✅ for both error and success
  const [messageType, setMessageType] = useState<'success' | 'error'>(
    'success'
  );

  useEffect(() => {
    if (sector) {
      setName(sector.name);
      // setParentId(sector.parentId); // if backend returns it later
    }
  }, [sector]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage('Sector name is required.');
      setMessageType('error');
      return;
    }

    try {
      if (id) {
        await updateSector({ id: +id, data: { name, parentId } }).unwrap();
      } else {
        await createSector({ name, parentId }).unwrap();
      }
      setMessage('Sector saved successfully!');
      setMessageType('success');

      // ✅ After short delay (1.5 sec), navigate back
      setTimeout(() => {
        navigate('/sectors');
      }, 1500);
    } catch (err) {
      const errorMessage =
        (err as any)?.data?.message ||
        'Failed to save sector. Please try again.';
      setMessage(errorMessage);
      setMessageType('error');
    }
  };

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (loadError) {
    const backendMessage =
      (loadError as any)?.data?.message || 'Unknown error occurred';
    return (
      <Stack spacing={2}>
        <Alert severity="error">{backendMessage}</Alert>
        <Button variant="outlined" onClick={() => navigate('/sectors')}>
          Go Back
        </Button>
      </Stack>
    );
  }

  return (
    <Stack spacing={2} component="form" onSubmit={handleSubmit}>
      <Typography variant="h4">{id ? 'Edit Sector' : 'Add Sector'}</Typography>

      {message && <Alert severity={messageType}>{message}</Alert>}

      <TextField
        label="Sector Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        fullWidth
      />

      {/* Show parent sector selection only on CREATE */}
      {!id && (
        <Stack spacing={1}>
          <Typography variant="subtitle1">
            Select a parent sector (optional):
          </Typography>
          <Typography variant="body2" color="text.secondary">
            If you select a parent sector, the new sector will be created inside
            it. <br />
            If you don't select anything, it will be created at the top level.
          </Typography>
          <SectorTree
            sectors={sectors}
            onSelectParent={(selectedId) => setParentId(selectedId)}
            selectedId={parentId}
          />
        </Stack>
      )}

      <Button type="submit" variant="contained">
        {id ? 'Update' : 'Create'}
      </Button>
    </Stack>
  );
}
