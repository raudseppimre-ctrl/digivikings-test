import React, { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

interface Sector {
  id: number;
  name: string;
  children?: Sector[];
}

interface SectorTreeProps {
  sectors: Sector[];
  onSelectParent: (id: number | null) => void;
  selectedId?: number | null;
}

export default function SectorTree({
  sectors,
  onSelectParent,
  selectedId,
}: SectorTreeProps) {
  const [lastSelectedItem, setLastSelectedItem] = useState<string | null>(
    selectedId ? selectedId.toString() : null
  );

  const renderTree = (sector: Sector) => (
    <TreeItem key={sector.id} itemId={sector.id.toString()} label={sector.name}>
      {sector.children?.map((child) => renderTree(child))}
    </TreeItem>
  );

  const handleItemSelectionToggle = (
    event: React.SyntheticEvent,
    itemId: string,
    isSelected: boolean
  ) => {
    if (isSelected) {
      setLastSelectedItem(itemId);
      onSelectParent(Number(itemId)); // 🔥 Callback to parent
    } else {
      setLastSelectedItem(null);
      onSelectParent(null); // 🔥 Clear selection
    }
  };

  return (
    <Stack spacing={2}>
      <Typography>
        {lastSelectedItem == null
          ? 'No sector selected'
          : `Selected sector ID: ${lastSelectedItem}`}
      </Typography>

      <Box sx={{ minHeight: 352, minWidth: 300 }}>
        <SimpleTreeView
          onItemSelectionToggle={handleItemSelectionToggle}
          slots={{
            expandIcon: ExpandMoreIcon,
            collapseIcon: ChevronRightIcon,
          }}
        >
          {sectors.map((sector) => renderTree(sector))}
        </SimpleTreeView>
      </Box>
    </Stack>
  );
}
