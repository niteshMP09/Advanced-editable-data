import React, { useEffect, useMemo } from 'react';
import {
  Box,
  Typography,
  TablePagination,
  TableBody,
  Table,
  TableContainer,
  Paper,
  TableSortLabel,
  Tooltip,
} from '@mui/material';
import type { Employee } from '@/types';
import { useTable } from '@/context';
import EditableRow from '@/components/EditableRow';
import TableHeader from '@/components/TableHeader';
import VirtualizedBody from '@/components/VirtualisedBody';
import TableToolbar from '@/components/TableToolbar';
import FilterBar from '@/components/FilterBar';
import { COLUMNS } from '@/components/TableHeader';

const VIRTUAL_TABLE_HEIGHT = 600;

// Column widths total: 60+160+220+130+150+110+70+110+110+120 = 1240
const TABLE_MIN_WIDTH = 1240;

function DataTable() {
  const { state, dispatch, processedData } = useTable();
  const virtualContainerRef = React.useRef<HTMLDivElement>(null);
  const [virtualWidth, setVirtualWidth] = React.useState(TABLE_MIN_WIDTH);
  const [showFilters, setShowFilters] = React.useState(false);
  const toggleFilters = React.useCallback(() => setShowFilters((v) => !v), []);

  const updateVirtualWidth = React.useCallback(() => {
    const availableWidth = virtualContainerRef.current?.clientWidth ?? TABLE_MIN_WIDTH;
    setVirtualWidth(Math.max(TABLE_MIN_WIDTH, availableWidth));
  }, []);

  useEffect(() => {
    updateVirtualWidth();
    window.addEventListener('resize', updateVirtualWidth);
    return () => window.removeEventListener('resize', updateVirtualWidth);
  }, [updateVirtualWidth]);

  useEffect(() => {
    if (state.useVirtualScroll) updateVirtualWidth();
  }, [state.useVirtualScroll, updateVirtualWidth]);

  const paginatedRows = useMemo(() => {
    if (state.useVirtualScroll) return [];
    const start = state.page * state.pageSize;
    return processedData.slice(start, start + state.pageSize);
  }, [processedData, state.page, state.pageSize, state.useVirtualScroll]);

  const virtualColumnWidths = useMemo(() => {
    const scale = virtualWidth / TABLE_MIN_WIDTH;
    return COLUMNS.reduce<Record<string, number>>((acc, col) => {
      acc[col.key] = Math.round(col.width * scale);
      return acc;
    }, {});
  }, [virtualWidth]);

  return (
    <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden' }}>
      <TableToolbar showFilters={showFilters} onToggleFilters={toggleFilters} />
      {showFilters && <FilterBar />}

      {state.useVirtualScroll ? (
        <Box ref={virtualContainerRef} sx={{ overflowX: 'auto', width: '100%' }}>
          <Box sx={{ width: virtualWidth }}>
            <Box
              sx={{
                display: 'flex',
                backgroundColor: 'primary.main',
                borderBottom: '1px solid',
                borderColor: 'divider',
              }}
            >
              {COLUMNS.map((col) => {
                const sortEntry = state.sorts.find((s) => s.key === col.key);
                const sortIndex = state.sorts.findIndex((s) => s.key === col.key);
                const isActive = !!sortEntry && sortEntry.direction !== null;

                return (
                  <Box
                    key={col.key}
                    onClick={
                      col.sortable
                        ? () => dispatch({ type: 'SET_SORT', key: col.key as keyof Employee })
                        : undefined
                    }
                    sx={{
                      py: 1.5,
                      px: 1,
                      width: virtualColumnWidths[col.key],
                      minWidth: virtualColumnWidths[col.key],
                      color: 'primary.contrastText',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      userSelect: 'none',
                      cursor: col.sortable ? 'pointer' : 'default',
                      display: 'flex',
                      alignItems: 'center',
                      backgroundColor: isActive ? 'rgba(255,255,255,0.18)' : undefined,
                      borderBottom: isActive ? '3px solid rgba(255,255,255,0.85)' : '3px solid transparent',
                      transition: 'background-color 0.2s',
                      '&:hover': col.sortable
                        ? { backgroundColor: 'rgba(255,255,255,0.1)' }
                        : undefined,
                    }}
                  >
                    {col.sortable ? (
                      <Tooltip
                        title={
                          state.sorts.length > 1 && sortIndex >= 0
                            ? `Sort priority: ${sortIndex + 1}`
                            : 'Click to sort'
                        }
                        placement="top"
                      >
                        <TableSortLabel
                          active={isActive}
                          direction={sortEntry?.direction ?? 'asc'}
                          onClick={() =>
                            dispatch({ type: 'SET_SORT', key: col.key as keyof Employee })
                          }
                          sx={{
                            color: 'primary.contrastText !important',
                            '& .MuiTableSortLabel-icon': {
                              color: 'primary.contrastText !important',
                            },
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
                                  flexShrink: 0,
                                }}
                              >
                                {sortIndex + 1}
                              </Typography>
                            )}
                          </Box>
                        </TableSortLabel>
                      </Tooltip>
                    ) : (
                      <Typography variant="inherit">{col.label}</Typography>
                    )}
                  </Box>
                );
              })}
            </Box>

            <VirtualizedBody
              rows={processedData}
              containerHeight={VIRTUAL_TABLE_HEIGHT}
              containerWidth={virtualWidth}
              columnWidths={virtualColumnWidths}
            />
          </Box>
        </Box>
      ) : (
        <TableContainer sx={{ maxHeight: VIRTUAL_TABLE_HEIGHT + 60, overflowX: 'auto' }}>
          <Table
            stickyHeader
            size="small"
            sx={{ minWidth: TABLE_MIN_WIDTH, tableLayout: 'fixed' }}
          >
            <TableHeader />
            <TableBody>
              {paginatedRows.map((row) => (
                <EditableRow key={row.id} row={row} />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!state.useVirtualScroll && (
        <TablePagination
          component="div"
          count={processedData.length}
          page={state.page}
          rowsPerPage={state.pageSize}
          rowsPerPageOptions={[25, 50, 100, 200]}
          onPageChange={(_, p) => dispatch({ type: 'SET_PAGE', page: p })}
          onRowsPerPageChange={(e) =>
            dispatch({ type: 'SET_PAGE_SIZE', pageSize: parseInt(e.target.value, 10) })
          }
          sx={{ borderTop: '1px solid', borderColor: 'divider' }}
        />
      )}
    </Paper>
  );
}

export default DataTable;
