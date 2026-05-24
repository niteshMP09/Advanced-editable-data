import React from 'react';
import {
  Box,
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

      <TableContainer sx={{ maxHeight: VIRTUAL_TABLE_HEIGHT + 60, overflowX: 'auto' }}>
        <Table
          stickyHeader
          size="small"
          sx={{ minWidth: TABLE_MIN_WIDTH, tableLayout: 'fixed' }}
        >
          <TableHeader />

          {state.useVirtualScroll ? (
            /* Virtual scroll mode: react-window renders rows outside standard <tbody> */
            <tbody>
              <tr>
                <td colSpan={10} style={{ padding: 0, border: 'none' }}>
                  <VirtualizedBody
                    rows={processedData}
                    containerHeight={VIRTUAL_TABLE_HEIGHT}
                  />
                </td>
              </tr>
            </tbody>
          ) : (
            <TableBody>
              {paginatedRows.map((row) => (
                <EditableRow key={row.id} row={row} />
              ))}
            </TableBody>
          )}
        </Table>
      </TableContainer>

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
