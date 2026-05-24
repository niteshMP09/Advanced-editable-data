import React, { useCallback, useMemo } from 'react';
import { Box } from '@mui/material';
import type { Employee } from '../../types';
import { useTable } from '../../context/TableContext';
import FilterHeader from './FilterHeader';
import FilterInputs from './FilterInputs';

const FilterBar = React.memo(function FilterBar() {
  const { state, dispatch, processedData } = useTable();

  const activeCount = useMemo(
    () => Object.values(state.filters).filter((v) => v.trim()).length,
    [state.filters]
  );

  const handleFilterChange = useCallback(
    (field: keyof Employee, value: string) => {
      dispatch({ type: 'SET_FILTER', field, value });
    },
    [dispatch]
  );

  const handleClearAll = useCallback(() => {
    dispatch({ type: 'CLEAR_FILTERS' });
  }, [dispatch]);

  return (
    <Box
      sx={{
        px: 2,
        py: 1.5,
        borderBottom: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'grey.50',
      }}
    >
      <FilterHeader
        activeCount={activeCount}
        rowCount={processedData.length}
        onClearAll={handleClearAll}
      />
      <FilterInputs filters={state.filters} onFilterChange={handleFilterChange} />
    </Box>
  );
});

export default FilterBar;
