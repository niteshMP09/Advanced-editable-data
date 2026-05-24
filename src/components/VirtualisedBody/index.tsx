import React from 'react';
import { FixedSizeList } from 'react-window';
import type { ListChildComponentProps } from 'react-window';
import { Box } from '@mui/material';
import type { Employee } from '../../types';
import EditableRow from '../EditableRow';

interface VirtualizedBodyProps {
  rows: Employee[];
  containerHeight: number;
  containerWidth: number;
  columnWidths: Record<string, number>;
}

interface VirtualItemData {
  rows: Employee[];
  columnWidths: Record<string, number>;
}

const ROW_HEIGHT = 52;

// Each virtual row rendered by react-window
const VirtualRow = React.memo(function VirtualRow({
  index,
  style,
  data,
}: ListChildComponentProps<VirtualItemData>) {
  const row = data.rows[index];
  return (
    <EditableRow
      key={row.id}
      row={row}
      style={style}
      virtual
      virtualColumnWidths={data.columnWidths}
    />
  );
});

function VirtualizedBody({ rows, containerHeight, containerWidth, columnWidths }: VirtualizedBodyProps) {

  return (
    <Box sx={{ display: 'block', overflow: 'hidden' }}>
      <FixedSizeList
        height={containerHeight}
        itemCount={rows.length}
        itemSize={ROW_HEIGHT}
        itemData={{ rows, columnWidths }}
        width={containerWidth}
        overscanCount={5}
        style={{ overflowX: 'hidden' }}
      >
        {VirtualRow}
      </FixedSizeList>
    </Box>
  );
}

export default VirtualizedBody;
