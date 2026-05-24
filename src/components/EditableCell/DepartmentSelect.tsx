import React, { useCallback } from 'react';
import { Box, Select, MenuItem, TableCell } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { DEPARTMENT_OPTIONS } from '../../utils/editableCellOptions';

interface DepartmentSelectProps {
  value: string | number;
  onChange: (value: string | number) => void;
  virtual?: boolean;
  width?: number;
}

const DepartmentSelect = React.memo(function DepartmentSelect({
  value,
  onChange,
  virtual = false,
  width = 120,
}: DepartmentSelectProps) {
  const handleSelectChange = useCallback(
    (e: SelectChangeEvent) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  const CellWrapper = virtual ? Box : TableCell;

  return (
    <CellWrapper sx={{ py: 0.5, px: 1, width, minWidth: width, display: 'flex', alignItems: 'center' }}>
      <Select
        size="small"
        value={String(value)}
        onChange={handleSelectChange}
        sx={{ minWidth: 130 }}
      >
        {DEPARTMENT_OPTIONS.map((opt) => (
          <MenuItem key={opt} value={opt}>
            {opt}
          </MenuItem>
        ))}
      </Select>
    </CellWrapper>
  );
});

export default DepartmentSelect;
