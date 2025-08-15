import React, { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import {
  Box,
  IconButton,
  Stack,
  Typography,
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

interface Sector {
  id: number;
  name: string;
  children?: Sector[];
}

interface SectorListProps {
  sectors: Sector[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const SectorList = ({ sectors, onEdit, onDelete }: SectorListProps) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false); // 👈 Nice boolean naming
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleDeleteClick = (id: number) => {
    setSelectedId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedId !== null) {
      onDelete(selectedId);
    }
    setIsDeleteDialogOpen(false);
    setSelectedId(null);
  };

  const handleCancelDelete = () => {
    setIsDeleteDialogOpen(false);
    setSelectedId(null);
  };

  const renderTree = (sector: Sector) => (
    <TreeItem
      key={sector.id}
      itemId={sector.id.toString()}
      label={
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          width="100%"
        >
          <Typography variant="body1">{sector.name}</Typography>
          <Stack direction="row" spacing={0.5}>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(sector.id);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteClick(sector.id); // 👈 Open confirm dialog
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Box>
      }
    >
      {sector.children?.map((child) => renderTree(child))}
    </TreeItem>
  );

  return (
    <>
      <SimpleTreeView>
        {sectors.map((sector) => renderTree(sector))}
      </SimpleTreeView>

      {/* ✅ Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onClose={handleCancelDelete}>
        <DialogTitle>Are you sure you want to delete this sector?</DialogTitle>
        <DialogActions>
          <Button onClick={handleCancelDelete}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default SectorList;
