import React from 'react';
import { Box, TableCell } from '@mui/material';

interface RowIdCellProps {
  id: number;
  virtual?: boolean;
  width?: number;
}

const RowIdCell = React.memo(function RowIdCell({
  id,
  virtual = false,
  width = 60,
}: RowIdCellProps) {
  const CellWrapper = virtual ? Box : TableCell;

  return (
    <CellWrapper sx={{ py: 0.75, px: 1, width, minWidth: width, fontSize: '0.875rem' }}>
      {id}
    </CellWrapper>
  );
});

export default RowIdCell;
