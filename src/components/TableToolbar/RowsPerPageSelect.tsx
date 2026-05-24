import React, { useCallback } from 'react';
import { Box, Select, MenuItem, Typography } from '@mui/material';
import { PAGE_SIZE_OPTIONS } from '../../utils/tableToolbarConfig';

interface RowsPerPageSelectProps {
  pageSize: number;
  onPageSizeChange: (size: number) => void;
}

const RowsPerPageSelect = React.memo(function RowsPerPageSelect({
  pageSize,
  onPageSizeChange,
}: RowsPerPageSelectProps) {
  const handleChange = useCallback(
    (e: any) => {
      onPageSizeChange(Number(e.target.value));
    },
    [onPageSizeChange]
  );

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography variant="caption" color="text.secondary">
        Rows:
      </Typography>
      <Select
        size="small"
        value={pageSize}
        onChange={handleChange}
        sx={{ minWidth: 70 }}
      >
        {PAGE_SIZE_OPTIONS.map((n) => (
          <MenuItem key={n} value={n}>
            {n}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
});

export default RowsPerPageSelect;
