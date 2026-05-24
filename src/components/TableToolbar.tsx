import React from 'react';
import {
  Box,
  Typography,
  Button,
  ButtonGroup,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  Badge,
  Divider,
  Stack,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import ViewListIcon from '@mui/icons-material/ViewList';
import DynamicFeedIcon from '@mui/icons-material/DynamicFeed';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { useTable } from '../context/TableContext';
import { exportToCSV } from '../utils/tableUtils';

const TableToolbar = React.memo(function TableToolbar() {
  const { state, dispatch, processedData, hasUnsavedChanges } = useTable();
  const unsavedCount = Object.keys(state.editState).length;

  return (
    <Box
      sx={{
        px: 2,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 2,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box flex={1} minWidth={200}>
        <Typography variant="h6" fontWeight={700} color="primary">
          Employee Data Table
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {state.data.length.toLocaleString()} total rows
          {state.sorts.length > 0 && ` · ${state.sorts.length} sort(s) active`}
        </Typography>
      </Box>

      {hasUnsavedChanges && (
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <WarningAmberIcon color="warning" fontSize="small" />
          <Typography variant="caption" color="warning.main" fontWeight={600}>
            {unsavedCount} row{unsavedCount > 1 ? 's' : ''} with unsaved changes
          </Typography>
        </Stack>
      )}

      {/* View toggle */}
      <Tooltip title={state.useVirtualScroll ? 'Switch to Pagination' : 'Switch to Virtual Scroll'}>
        <ButtonGroup size="small" variant="outlined">
          <Button
            startIcon={<DynamicFeedIcon />}
            variant={state.useVirtualScroll ? 'contained' : 'outlined'}
            onClick={() => !state.useVirtualScroll && dispatch({ type: 'TOGGLE_VIRTUAL_SCROLL' })}
          >
            Virtual
          </Button>
          <Button
            startIcon={<ViewListIcon />}
            variant={!state.useVirtualScroll ? 'contained' : 'outlined'}
            onClick={() => state.useVirtualScroll && dispatch({ type: 'TOGGLE_VIRTUAL_SCROLL' })}
          >
            Paginated
          </Button>
        </ButtonGroup>
      </Tooltip>

      {/* Rows per page (only in pagination mode) */}
      {!state.useVirtualScroll && (
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="caption">Rows per page:</Typography>
          <Select
            size="small"
            value={state.pageSize}
            onChange={(e) =>
              dispatch({ type: 'SET_PAGE_SIZE', pageSize: Number(e.target.value) })
            }
            sx={{ minWidth: 70 }}
          >
            {[25, 50, 100, 200].map((n) => (
              <MenuItem key={n} value={n}>{n}</MenuItem>
            ))}
          </Select>
        </Box>
      )}

      <Divider orientation="vertical" flexItem />

      {/* Export */}
      <Tooltip title="Export visible data to CSV">
        <Button
          size="small"
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={() => exportToCSV(processedData)}
        >
          Export CSV
        </Button>
      </Tooltip>
    </Box>
  );
});

export default TableToolbar;
