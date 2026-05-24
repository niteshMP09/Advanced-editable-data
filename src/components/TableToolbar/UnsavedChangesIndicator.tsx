import React from 'react';
import { Stack, Typography } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

interface UnsavedChangesIndicatorProps {
  unsavedCount: number;
}

const UnsavedChangesIndicator = React.memo(function UnsavedChangesIndicator({
  unsavedCount,
}: UnsavedChangesIndicatorProps) {
  return (
    <Stack direction="row" sx={{ alignItems: 'center' }} spacing={0.5}>
      <WarningAmberIcon color="warning" fontSize="small" />
      <Typography variant="caption" color="warning.main" sx={{ fontWeight: 600 }}>
        {unsavedCount} unsaved
      </Typography>
    </Stack>
  );
});

export default UnsavedChangesIndicator;
