import React from 'react';
import { Box, TableCell, Chip } from '@mui/material';
import type { Employee } from '../../types';
import { STATUS_COLORS } from '../../utils/editableRowConfig';

interface StatusBadgeProps {
  status: Employee['status'];
  virtual?: boolean;
  width?: number;
}

const StatusBadge = React.memo(function StatusBadge({
  status,
  virtual = false,
  width = 120,
}: StatusBadgeProps) {
  const CellWrapper = virtual ? Box : TableCell;

  return (
    <CellWrapper sx={{ py: 0.75, px: 1, width, minWidth: width }}>
      <Chip
        label={status}
        color={STATUS_COLORS[status]}
        size="small"
      />
    </CellWrapper>
  );
});

export default StatusBadge;
