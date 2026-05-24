import React, { useRef, useCallback } from 'react';
import { FixedSizeList } from 'react-window';
import type { ListChildComponentProps } from 'react-window';
import { Box, TableBody } from '@mui/material';
import type { Employee } from '../types';
import EditableRow from './EditableRow';

interface VirtualizedBodyProps {
  rows: Employee[];
  containerHeight: number;
}

const ROW_HEIGHT = 52;

// Each virtual row rendered by react-window
const VirtualRow = React.memo(function VirtualRow({
  index,
  style,
  data,
}: ListChildComponentProps<Employee[]>) {
  const row = data[index];
  return <EditableRow key={row.id} row={row} style={style} />;
});

function VirtualizedBody({ rows, containerHeight }: VirtualizedBodyProps) {
  const listRef = useRef<FixedSizeList>(null);

  return (
    <Box sx={{ display: 'block', overflow: 'hidden' }}>
      <FixedSizeList
        ref={listRef}
        height={containerHeight}
        itemCount={rows.length}
        itemSize={ROW_HEIGHT}
        itemData={rows}
        width="100%"
        overscanCount={5}
        style={{ overflowX: 'hidden' }}
      >
        {VirtualRow}
      </FixedSizeList>
    </Box>
  );
}

export default VirtualizedBody;
