import React from 'react';
import {
  Box,
  Typography,
  TablePagination,
  TableBody,
  Table,
  TableContainer,
  Paper,
} from '@mui/material';
import { useTable } from '../context/TableContext';
import EditableRow from './EditableRow';
import TableHeader from './TableHeader';
import VirtualizedBody from './VirtualizedBody';
import TableToolbar from './TableToolbar';
import FilterBar from './FilterBar';
import { COLUMNS } from './TableHeader';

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

  React.useEffect(() => {
    updateVirtualWidth();
    window.addEventListener('resize', updateVirtualWidth);
    return () => window.removeEventListener('resize', updateVirtualWidth);
  }, [updateVirtualWidth]);

  React.useEffect(() => {
    if (state.useVirtualScroll) updateVirtualWidth();
  }, [state.useVirtualScroll, updateVirtualWidth]);

  const paginatedRows = React.useMemo(() => {
    if (state.useVirtualScroll) return [];
    const start = state.page * state.pageSize;
    return processedData.slice(start, start + state.pageSize);
  }, [processedData, state.page, state.pageSize, state.useVirtualScroll]);

  const virtualColumnWidths = React.useMemo(() => {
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
              {COLUMNS.map((col) => (
                <Box
                  key={col.key}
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
                  }}
                >
                  <Typography variant="inherit">{col.label}</Typography>
                </Box>
              ))}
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
