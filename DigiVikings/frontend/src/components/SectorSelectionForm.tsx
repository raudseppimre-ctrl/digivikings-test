import React, { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';

interface Sector {
  id: number;
  name: string;
  children?: Sector[];
}

interface SectorSelectionFormProps {
  sectors: Sector[];
  onSave: (username: string, selectedSectorIds: number[]) => void;
  initialUsername?: string;
  initialSelectedSectorIds?: number[];
}

const SectorSelectionForm = ({
  sectors,
  onSave,
  initialUsername = '',
  initialSelectedSectorIds = [],
}: SectorSelectionFormProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialSelectedSectorIds.map((id) => id.toString()) // ✅ Convert numbers to strings
  );
  const [username, setUsername] = useState(initialUsername);

  const handleSelectionChange = (event: any, ids: string[]) => {
    setSelectedIds(ids); // ids are strings
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      alert('Please enter a username.');
      return;
    }
    const sectorIds = selectedIds.map((id) => Number(id));
    onSave(username.trim(), sectorIds);
  };

  const renderTree = (sector: Sector) => (
    <TreeItem key={sector.id} itemId={sector.id.toString()} label={sector.name}>
      {sector.children?.map((child) => renderTree(child))}
    </TreeItem>
  );

  return (
    <Stack spacing={2} component="form" onSubmit={handleSubmit}>
      <Typography variant="h4">Select Sectors and Save</Typography>

      <TextField
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        fullWidth
      />

      <SimpleTreeView
        multiSelect
        checkboxSelection
        defaultSelectedItems={selectedIds} // ✅ UNCONTROLLED default selection
        onSelectedItemsChange={handleSelectionChange}
      >
        {sectors.map((sector) => renderTree(sector))}
      </SimpleTreeView>

      <Button
        type="submit"
        variant="contained"
        disabled={selectedIds.length === 0}
      >
        Save
      </Button>
    </Stack>
  );
};

export default SectorSelectionForm;
