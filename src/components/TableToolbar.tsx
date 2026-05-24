import React from 'react';
import {
  Box,
  Button,
  Select,
  MenuItem,
  Typography,
  Badge,
  Stack,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import ViewListIcon from '@mui/icons-material/ViewList';
import LayersIcon from '@mui/icons-material/Layers';
import FilterListIcon from '@mui/icons-material/FilterList';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import { useTable } from '../context/TableContext';
import { exportToCSV } from '../utils/tableUtils';

interface TableToolbarProps {
  showFilters: boolean;
  onToggleFilters: () => void;
}

const TableToolbar = React.memo(function TableToolbar({
  showFilters,
  onToggleFilters,
}: TableToolbarProps) {
  const { state, dispatch, processedData, hasUnsavedChanges } = useTable();
  const unsavedCount = Object.keys(state.editState).length;
  const activeFilterCount = Object.values(state.filters).filter((v) => v.trim()).length;

  return (
    <Box
      sx={{
        px: 2,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 1.5,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {/* Left controls */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, flexWrap: 'wrap' }}>
        {/* Filters toggle */}
        <Badge badgeContent={activeFilterCount || null} color="primary" overlap="circular">
          <Button
            size="small"
            variant="outlined"
            startIcon={<FilterListIcon />}
            endIcon={
              <KeyboardArrowDownIcon
                sx={{
                  transform: showFilters ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s',
                  ml: -0.5,
                }}
              />
            }
            onClick={onToggleFilters}
            sx={{
              borderColor: showFilters || activeFilterCount > 0 ? 'primary.main' : 'divider',
              color: showFilters || activeFilterCount > 0 ? 'primary.main' : 'text.secondary',
              textTransform: 'none',
              fontWeight: 500,
            }}
          >
            Filters
          </Button>
        </Badge>

        {/* Virtual scroll button */}
        <Button
          size="small"
          variant={state.useVirtualScroll ? 'contained' : 'outlined'}
          startIcon={<LayersIcon />}
          onClick={() => !state.useVirtualScroll && dispatch({ type: 'TOGGLE_VIRTUAL_SCROLL' })}
          sx={{ textTransform: 'none', fontWeight: 500 }}
        >
          Virtual
        </Button>

        {/* Paginated button */}
        <Button
          size="small"
          variant={!state.useVirtualScroll ? 'contained' : 'outlined'}
          startIcon={<ViewListIcon />}
          onClick={() => state.useVirtualScroll && dispatch({ type: 'TOGGLE_VIRTUAL_SCROLL' })}
          sx={{ textTransform: 'none', fontWeight: 500 }}
        >
          Paginated
        </Button>

        {/* Rows per page (paginated mode only) */}
        {!state.useVirtualScroll && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Rows:
            </Typography>
            <Select
              size="small"
              value={state.pageSize}
              onChange={(e) =>
                dispatch({ type: 'SET_PAGE_SIZE', pageSize: Number(e.target.value) })
              }
              sx={{ minWidth: 70 }}
            >
              {[25, 50, 100, 200].map((n) => (
                <MenuItem key={n} value={n}>
                  {n}
                </MenuItem>
              ))}
            </Select>
          </Box>
        )}

        {/* Unsaved changes indicator */}
        {hasUnsavedChanges && (
          <Stack direction="row" sx={{ alignItems: 'center' }} spacing={0.5}>
            <WarningAmberIcon color="warning" fontSize="small" />
            <Typography variant="caption" color="warning.main" sx={{ fontWeight: 600 }}>
              {unsavedCount} unsaved
            </Typography>
          </Stack>
        )}
      </Box>

      {/* Right: Export CSV */}
      <Button
        size="small"
        variant="outlined"
        startIcon={<DownloadIcon />}
        onClick={() => exportToCSV(processedData)}
        sx={{ textTransform: 'none', fontWeight: 500 }}
      >
        Export CSV
      </Button>
    </Box>
  );
});

export default TableToolbar;
