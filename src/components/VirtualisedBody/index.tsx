import { useMemo } from 'react';
import { FixedSizeList } from 'react-window';
import { Box } from '@mui/material';
import type { Employee } from '../../types';
import { ROW_HEIGHT } from '../../utils/virtualisedBodyConfig';
import VirtualRow from './VirtualRow';

interface VirtualizedBodyProps {
  rows: Employee[];
  containerHeight: number;
  containerWidth: number;
  columnWidths: Record<string, number>;
}

function VirtualizedBody({
  rows,
  containerHeight,
  containerWidth,
  columnWidths,
}: VirtualizedBodyProps) {
  const itemData = useMemo(
    () => ({ rows, columnWidths }),
    [rows, columnWidths]
  );

  return (
    <Box sx={{ display: 'block', overflow: 'hidden' }}>
      <FixedSizeList
        height={containerHeight}
        itemCount={rows.length}
        itemSize={ROW_HEIGHT}
        itemData={itemData}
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
