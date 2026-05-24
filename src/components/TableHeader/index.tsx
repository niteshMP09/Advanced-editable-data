import React from 'react';
import {
  TableHead,
  TableRow,
  TableCell,
  TableSortLabel,
  Tooltip,
  Box,
  Typography,
} from '@mui/material';
import type { Employee } from '../../types';
import { useTable } from '../../context/TableContext';

interface Column {
  key: keyof Employee | 'actions';
  label: string;
  sortable: boolean;
  width: number;
}

const COLUMNS: Column[] = [
  { key: 'id',         label: 'ID',         sortable: true,  width: 60  },
  { key: 'name',       label: 'Name',       sortable: true,  width: 160 },
  { key: 'email',      label: 'Email',      sortable: true,  width: 220 },
  { key: 'department', label: 'Department', sortable: true,  width: 130 },
  { key: 'role',       label: 'Role',       sortable: true,  width: 150 },
  { key: 'salary',     label: 'Salary',     sortable: true,  width: 110 },
  { key: 'age',        label: 'Age',        sortable: true,  width: 70  },
  { key: 'joinDate',   label: 'Join Date',  sortable: true,  width: 110 },
  { key: 'status',     label: 'Status',     sortable: true,  width: 110 },
  { key: 'actions',    label: 'Actions',    sortable: false, width: 120 },
];

export { COLUMNS };

const TableHeader = React.memo(function TableHeader() {
  const { state, dispatch } = useTable();

  return (
    <TableHead>
      <TableRow sx={{ backgroundColor: 'primary.main' }}>
        {COLUMNS.map((col) => {
          const sortEntry = state.sorts.find((s) => s.key === col.key);
          const sortIndex = state.sorts.findIndex((s) => s.key === col.key);

          return (
            <TableCell
              key={col.key}
              sx={{
                py: 1.5,
                width: col.width,
                minWidth: col.width,
                color: 'primary.contrastText',
                fontWeight: 700,
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                userSelect: 'none',
                backgroundColor: sortEntry
                  ? 'rgba(255,255,255,0.18) !important'
                  : undefined,
                borderBottom: sortEntry
                  ? '3px solid rgba(255,255,255,0.85) !important'
                  : undefined,
                transition: 'background-color 0.2s',
              }}
            >
              {col.sortable ? (
                <Tooltip
                  title={
                    state.sorts.length > 1
                      ? `Sort priority: ${sortIndex + 1}`
                      : 'Click to sort'
                  }
                  placement="top"
                >
                  <TableSortLabel
                    active={!!sortEntry && sortEntry.direction !== null}
                    direction={sortEntry?.direction ?? 'asc'}
                    onClick={() =>
                      dispatch({ type: 'SET_SORT', key: col.key as keyof Employee })
                    }
                    sx={{
                      color: 'primary.contrastText !important',
                      '& .MuiTableSortLabel-icon': { color: 'primary.contrastText !important' },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      {col.label}
                      {sortIndex >= 0 && state.sorts.length > 1 && (
                        <Typography
                          component="span"
                          sx={{
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            background: 'rgba(255,255,255,0.25)',
                            borderRadius: '50%',
                            width: 16,
                            height: 16,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {sortIndex + 1}
                        </Typography>
                      )}
                    </Box>
                  </TableSortLabel>
                </Tooltip>
              ) : (
                col.label
              )}
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
});

export default TableHeader;
