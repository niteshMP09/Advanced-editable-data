import React, { useCallback, useMemo } from 'react';
import { Box } from '@mui/material';
import type { Employee } from '../../types';
import { useTable } from '../../context/TableContext';
import { exportToCSV } from '../../utils/tableUtils';
import FiltersToggleButton from './FiltersToggleButton';
import ViewToggleButtons from './ViewToggleButtons';
import RowsPerPageSelect from './RowsPerPageSelect';
import SortChips from './SortChips';
import UnsavedChangesIndicator from './UnsavedChangesIndicator';
import ExportCSVButton from './ExportCSVButton';

interface TableToolbarProps {
  showFilters: boolean;
  onToggleFilters: () => void;
}

const TableToolbar = React.memo(function TableToolbar({
  showFilters,
  onToggleFilters,
}: TableToolbarProps) {
  const { state, dispatch, processedData, hasUnsavedChanges } = useTable();

  const unsavedCount = useMemo(
    () => Object.keys(state.editState).length,
    [state.editState]
  );

  const activeFilterCount = useMemo(
    () => Object.values(state.filters).filter((v) => v.trim()).length,
    [state.filters]
  );

  const handleToggleVirtual = useCallback(() => {
    dispatch({ type: 'TOGGLE_VIRTUAL_SCROLL' });
  }, [dispatch]);

  const handlePageSizeChange = useCallback(
    (pageSize: number) => {
      dispatch({ type: 'SET_PAGE_SIZE', pageSize });
    },
    [dispatch]
  );

  const handleRemoveSort = useCallback(
    (key: keyof Employee) => {
      dispatch({ type: 'REMOVE_SORT', key });
    },
    [dispatch]
  );

  const handleSetSort = useCallback(
    (key: keyof Employee) => {
      dispatch({ type: 'SET_SORT', key });
    },
    [dispatch]
  );

  const handleClearSorts = useCallback(() => {
    dispatch({ type: 'CLEAR_SORTS' });
  }, [dispatch]);

  const handleExport = useCallback(() => {
    exportToCSV(processedData);
  }, [processedData]);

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
        <FiltersToggleButton
          showFilters={showFilters}
          activeFilterCount={activeFilterCount}
          onToggle={onToggleFilters}
        />

        <ViewToggleButtons
          useVirtualScroll={state.useVirtualScroll}
          onToggleVirtual={handleToggleVirtual}
        />

        {!state.useVirtualScroll && (
          <RowsPerPageSelect
            pageSize={state.pageSize}
            onPageSizeChange={handlePageSizeChange}
          />
        )}

        {state.sorts.length > 0 && (
          <SortChips
            sorts={state.sorts}
            onRemoveSort={handleRemoveSort}
            onSetSort={handleSetSort}
            onClearSorts={handleClearSorts}
          />
        )}

        {hasUnsavedChanges && (
          <UnsavedChangesIndicator unsavedCount={unsavedCount} />
        )}
      </Box>

      {/* Right: Export CSV */}
      <ExportCSVButton onExport={handleExport} />
    </Box>
  );
});

export default TableToolbar;
