import React, { useCallback } from 'react';
import { Box, TextField, TableCell } from '@mui/material';
import type { Employee } from '../../types';
import { NUMERIC_FIELDS } from '../../utils/editableCellOptions';

interface EditableInputProps {
  field: keyof Employee;
  value: string | number;
  onChange: (value: string | number) => void;
  virtual?: boolean;
  width?: number;
}

const EditableInput = React.memo(function EditableInput({
  field,
  value,
  onChange,
  virtual = false,
  width = 120,
}: EditableInputProps) {
  const isNumeric = NUMERIC_FIELDS.includes(field);

  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newVal = isNumeric ? parseFloat(e.target.value) || 0 : e.target.value;
      onChange(newVal);
    },
    [isNumeric, onChange]
  );

  const CellWrapper = virtual ? Box : TableCell;

  return (
    <CellWrapper sx={{ py: 0.5, px: 1, width, minWidth: width, display: 'flex', alignItems: 'center' }}>
      <TextField
        size="small"
        type={isNumeric ? 'number' : 'text'}
        value={value}
        onChange={handleTextChange}
        sx={{ width: isNumeric ? 100 : field === 'email' ? 200 : 140 }}
        slotProps={isNumeric ? { input: { inputProps: { min: 0 } } } : undefined}
      />
    </CellWrapper>
  );
});

export default EditableInput;
