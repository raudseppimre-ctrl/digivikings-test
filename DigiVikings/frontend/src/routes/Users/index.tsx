import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetUsersQuery, useDeleteUserMutation } from 'api/userApi'; // ✅ Assume you have these
import {
  Stack,
  Typography,
  Button,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

export default function Users() {
  const navigate = useNavigate();

  const { data: users, isLoading, error } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();

  const handleDelete = async (id: string) => {
    try {
      await deleteUser(id).unwrap();
    } catch (err) {
      console.error('Failed to delete user:', err);
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/users/${id}/edit`);
  };

  if (isLoading) return <CircularProgress />;

  if (error)
    return (
      <Alert severity="error">
        Failed to load users. Please try again later.
      </Alert>
    );

  return (
    <Stack spacing={2}>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>

      <Button variant="contained" onClick={() => navigate('/users/new')}>
        Add New User
      </Button>

      <List>
        {users?.map((user) => (
          <ListItem
            key={user.username} // ✅ use username instead of id
            secondaryAction={
              <Stack direction="row" spacing={0.5}>
                <IconButton
                  edge="end"
                  aria-label="edit"
                  onClick={() => handleEdit(user.username)} // ✅ pass username
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  edge="end"
                  aria-label="delete"
                  color="error"
                  onClick={() => handleDelete(user.username)} // ✅ pass username
                >
                  <DeleteIcon />
                </IconButton>
              </Stack>
            }
          >
            <ListItemText primary={user.username} />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
