import React, { useCallback } from 'react';
import { TableHead, TableRow } from '@mui/material';
import type { Employee } from '../../types';
import { useTable } from '../../context/TableContext';
import { COLUMNS } from '../../utils/tableHeaderConfig';
import HeaderCell from './HeaderCell';

const TableHeader = React.memo(function TableHeader() {
  const { state, dispatch } = useTable();

  const handleSort = useCallback(
    (key: keyof Employee | 'actions') => {
      dispatch({ type: 'SET_SORT', key: key as keyof Employee });
    },
    [dispatch]
  );

  return (
    <TableHead>
      <TableRow sx={{ backgroundColor: 'primary.main' }}>
        {COLUMNS.map((col) => {
          const sortEntry = state.sorts.find((s) => s.key === col.key);
          const sortIndex = state.sorts.findIndex((s) => s.key === col.key);

          return (
            <HeaderCell
              key={col.key}
              column={col}
              isSorted={!!sortEntry}
              sortDirection={sortEntry?.direction}
              sortPriority={sortIndex}
              totalSorts={state.sorts.length}
              onSort={handleSort}
            />
          );
        })}
      </TableRow>
    </TableHead>
  );
});

export { COLUMNS } from '../../utils/tableHeaderConfig';
export default TableHeader;
