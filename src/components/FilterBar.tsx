import React from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Chip,
  Stack,
} from '@mui/material';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import type { Employee } from '../types';
import { useTable } from '../context/TableContext';

interface FilterField {
  key: keyof Employee;
  label: string;
  placeholder: string;
}

const FILTER_FIELDS: FilterField[] = [
  { key: 'name',       label: 'Name',       placeholder: 'Search name...' },
  { key: 'email',      label: 'Email',      placeholder: 'Search email...' },
  { key: 'department', label: 'Department', placeholder: 'Search dept...' },
  { key: 'role',       label: 'Role',       placeholder: 'Search role...' },
  { key: 'salary',     label: 'Salary',     placeholder: '>50000 or <80000' },
  { key: 'status',     label: 'Status',     placeholder: 'Active / Inactive' },
];

const FilterBar = React.memo(function FilterBar() {
  const { state, dispatch, processedData } = useTable();
  const activeCount = Object.values(state.filters).filter((v) => v.trim()).length;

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
      <Stack direction="row" alignItems="center" spacing={1} mb={1} flexWrap="wrap">
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
          FILTERS
        </Typography>
        {activeCount > 0 && (
          <Chip
            label={`${activeCount} active`}
            size="small"
            color="primary"
            variant="outlined"
          />
        )}
        <Chip
          label={`${processedData.length.toLocaleString()} rows`}
          size="small"
          variant="outlined"
        />
        {activeCount > 0 && (
          <Button
            size="small"
            startIcon={<FilterListOffIcon />}
            onClick={() => dispatch({ type: 'CLEAR_FILTERS' })}
            color="error"
            variant="outlined"
            sx={{ ml: 'auto !important' }}
          >
            Clear All
          </Button>
        )}
      </Stack>

      <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
        {FILTER_FIELDS.map(({ key, label, placeholder }) => (
          <TextField
            key={key}
            label={label}
            placeholder={placeholder}
            size="small"
            value={state.filters[key] ?? ''}
            onChange={(e) =>
              dispatch({ type: 'SET_FILTER', field: key, value: e.target.value })
            }
            sx={{ width: 160 }}
            InputLabelProps={{ shrink: true }}
          />
        ))}
      </Stack>
    </Box>
  );
});

export default FilterBar;
