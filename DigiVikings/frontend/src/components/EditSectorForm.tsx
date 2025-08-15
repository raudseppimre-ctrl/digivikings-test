import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetSectorQuery, useUpdateSectorMutation } from 'api/sectorApi';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';

export default function EditSectorForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: sector,
    isLoading,
    error: loadError,
  } = useGetSectorQuery(id ? +id : 0);
  const [updateSector] = useUpdateSectorMutation();

  const [name, setName] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error'>(
    'success'
  );

  useEffect(() => {
    if (sector) {
      setName(sector.name);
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
      await updateSector({ id: +id!, data: { name } }).unwrap();
      setMessage('Sector updated successfully!');
      setMessageType('success');

      setTimeout(() => navigate('/sectors'), 1500);
    } catch (err) {
      const backendData = (err as any)?.data;
      let errorMessage = 'An unexpected error occurred';

      if (backendData) {
        if (backendData.messages) {
          errorMessage = Object.values(backendData.messages).join(', ');
        } else if (backendData.message) {
          errorMessage = backendData.message;
        }
      }

      setMessage(errorMessage);
      setMessageType('error');
    }
  };

  if (isLoading) {
    return <Typography>Loading...</Typography>;
  }

  if (loadError) {
    const backendMessage =
      (loadError as any)?.data?.message || 'Error loading sector';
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
      <Typography variant="h4">Edit Sector</Typography>

      {message && <Alert severity={messageType}>{message}</Alert>}

      <TextField
        label="Sector Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        fullWidth
      />

      <Button type="submit" variant="contained">
        Update
      </Button>
    </Stack>
  );
}
