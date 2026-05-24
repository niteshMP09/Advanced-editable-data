import React, { useCallback } from 'react';
import { Button } from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import ViewListIcon from '@mui/icons-material/ViewList';

interface ViewToggleButtonsProps {
  useVirtualScroll: boolean;
  onToggleVirtual: () => void;
}

const ViewToggleButtons = React.memo(function ViewToggleButtons({
  useVirtualScroll,
  onToggleVirtual,
}: ViewToggleButtonsProps) {
  const handleVirtualClick = useCallback(() => {
    if (!useVirtualScroll) {
      onToggleVirtual();
    }
  }, [useVirtualScroll, onToggleVirtual]);

  const handlePaginatedClick = useCallback(() => {
    if (useVirtualScroll) {
      onToggleVirtual();
    }
  }, [useVirtualScroll, onToggleVirtual]);

  return (
    <>
      <Button
        size="small"
        variant={useVirtualScroll ? 'contained' : 'outlined'}
        startIcon={<LayersIcon />}
        onClick={handleVirtualClick}
        sx={{ textTransform: 'none', fontWeight: 500 }}
      >
        Virtual
      </Button>

      <Button
        size="small"
        variant={!useVirtualScroll ? 'contained' : 'outlined'}
        startIcon={<ViewListIcon />}
        onClick={handlePaginatedClick}
        sx={{ textTransform: 'none', fontWeight: 500 }}
      >
        Paginated
      </Button>
    </>
  );
});

export default ViewToggleButtons;
