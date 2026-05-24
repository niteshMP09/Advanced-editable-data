import React from 'react';
import { Box, TextField } from '@mui/material';
import type { Employee } from '../../types';
import { FILTER_FIELDS } from '../../utils/filterBarConfig';

interface FilterInputsProps {
  filters: Partial<Record<keyof Employee, string>>;
  onFilterChange: (field: keyof Employee, value: string) => void;
}

const FilterInputs = React.memo(function FilterInputs({
  filters,
  onFilterChange,
}: FilterInputsProps) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
      {FILTER_FIELDS.map(({ key, label, placeholder }) => (
        <TextField
          key={key}
          label={label}
          placeholder={placeholder}
          size="small"
          value={filters[key] ?? ''}
          onChange={(e) => onFilterChange(key, e.target.value)}
          sx={{ width: 160 }}
          slotProps={{ inputLabel: { shrink: true } }}
        />
      ))}
    </Box>
  );
});

export default FilterInputs;
