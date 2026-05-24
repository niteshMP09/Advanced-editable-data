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

  const paginatedRows = React.useMemo(() => {
    if (state.useVirtualScroll) return [];
    const start = state.page * state.pageSize;
    return processedData.slice(start, start + state.pageSize);
  }, [processedData, state.page, state.pageSize, state.useVirtualScroll]);

  return (
    <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden' }}>
      <TableToolbar />
      <FilterBar />

      {state.useVirtualScroll ? (
        <Box sx={{ overflowX: 'auto' }}>
          <Box sx={{ minWidth: TABLE_MIN_WIDTH }}>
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
                    width: col.width,
                    minWidth: col.width,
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
              containerWidth={TABLE_MIN_WIDTH}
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
