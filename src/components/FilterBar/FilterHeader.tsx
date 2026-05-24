import React, { useCallback } from 'react';
import { Button, Typography, Chip, Stack } from '@mui/material';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';

interface FilterHeaderProps {
  activeCount: number;
  rowCount: number;
  onClearAll: () => void;
}

const FilterHeader = React.memo(function FilterHeader({
  activeCount,
  rowCount,
  onClearAll,
}: FilterHeaderProps) {
  const handleClearClick = useCallback(() => {
    onClearAll();
  }, [onClearAll]);

  return (
    <Stack
      direction="row"
      sx={{ alignItems: 'center', mb: 1, flexWrap: 'wrap' }}
      spacing={1}
    >
      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
        FILTERS
      </Typography>
      {activeCount > 0 && (
        <Chip
          label={`${activeCount} active`}
          size="small"
          color="primary"
          variant="outlined"
        />
      )}
      <Chip
        label={`${rowCount.toLocaleString()} rows`}
        size="small"
        variant="outlined"
      />
      {activeCount > 0 && (
        <Button
          size="small"
          startIcon={<FilterListOffIcon />}
          onClick={handleClearClick}
          color="error"
          variant="outlined"
          sx={{ ml: 'auto !important' }}
        >
          Clear All
        </Button>
      )}
    </Stack>
  );
});

export default FilterHeader;
