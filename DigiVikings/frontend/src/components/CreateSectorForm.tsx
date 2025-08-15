import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateSectorMutation, useGetSectorTreeQuery } from 'api/sectorApi';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import SectorTree from 'components/SectorTree';

export default function CreateSectorForm() {
  const navigate = useNavigate();
  const [createSector] = useCreateSectorMutation();
  const { data: sectors = [] } = useGetSectorTreeQuery();

  const [name, setName] = useState('');
  const [parentId, setParentId] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<'success' | 'error'>(
    'success'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage('Sector name is required.');
      setMessageType('error');
      return;
    }

    try {
      await createSector({ name, parentId }).unwrap();
      setMessage('Sector created successfully!');
      setMessageType('success');

      setTimeout(() => navigate('/sectors'), 1500);
    } catch (err) {
      console.log(err);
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

  return (
    <Stack spacing={2} component="form" onSubmit={handleSubmit}>
      <Typography variant="h4">Create Sector</Typography>

      {message && <Alert severity={messageType}>{message}</Alert>}

      <TextField
        label="Sector Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        fullWidth
      />

      <Stack spacing={1}>
        <Typography variant="subtitle1">
          Select a parent sector (optional):
        </Typography>
        <SectorTree
          sectors={sectors}
          onSelectParent={(selectedId) => setParentId(selectedId)}
          selectedId={parentId}
        />
      </Stack>

      <Button type="submit" variant="contained">
        Create
      </Button>
    </Stack>
  );
}
