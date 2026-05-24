import React, { useCallback } from 'react';
import { TableCell, TableSortLabel, Tooltip, Box } from '@mui/material';
import type { Employee } from '../../types';
import type { Column } from '../../utils/tableHeaderConfig';
import SortPriorityBadge from './SortPriorityBadge';

interface HeaderCellProps {
  column: Column;
  isSorted: boolean;
  sortDirection: 'asc' | 'desc' | null | undefined;
  sortPriority: number;
  totalSorts: number;
  onSort: (key: keyof Employee | 'actions') => void;
}

const HeaderCell = React.memo(function HeaderCell({
  column,
  isSorted,
  sortDirection,
  sortPriority,
  totalSorts,
  onSort,
}: HeaderCellProps) {
  const handleSort = useCallback(() => {
    onSort(column.key);
  }, [column.key, onSort]);

  const cellSx = {
    py: 1.5,
    width: column.width,
    minWidth: column.width,
    color: 'primary.contrastText',
    fontWeight: 700,
    fontSize: '0.8rem',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.05em',
    userSelect: 'none' as const,
    backgroundColor: isSorted ? 'rgba(255,255,255,0.18) !important' : undefined,
    borderBottom: isSorted ? '3px solid rgba(255,255,255,0.85) !important' : undefined,
    transition: 'background-color 0.2s',
  };

  if (!column.sortable) {
    return <TableCell sx={cellSx}>{column.label}</TableCell>;
  }

  return (
    <TableCell sx={cellSx}>
      <Tooltip
        title={
          totalSorts > 1 ? `Sort priority: ${sortPriority + 1}` : 'Click to sort'
        }
        placement="top"
      >
        <TableSortLabel
          active={isSorted && sortDirection !== null}
          direction={sortDirection ?? 'asc'}
          onClick={handleSort}
          sx={{
            color: 'primary.contrastText !important',
            '& .MuiTableSortLabel-icon': {
              color: 'primary.contrastText !important',
            },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {column.label}
            {sortPriority >= 0 && totalSorts > 1 && (
              <SortPriorityBadge index={sortPriority + 1} />
            )}
          </Box>
        </TableSortLabel>
      </Tooltip>
    </TableCell>
  );
});

export default HeaderCell;
