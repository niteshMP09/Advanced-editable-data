import React, { useCallback } from 'react';
import { TableCell, TextField, Select, MenuItem } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import type { Employee } from '../types';

interface EditableCellProps {
  field: keyof Employee;
  value: string | number;
  isEditing: boolean;
  onChange: (field: keyof Employee, value: string | number) => void;
}

const NUMERIC_FIELDS: (keyof Employee)[] = ['salary', 'age'];
const STATUS_OPTIONS: Employee['status'][] = ['Active', 'Inactive', 'On Leave'];
const DEPARTMENT_OPTIONS = [
  'Engineering', 'Marketing', 'Sales', 'HR', 'Finance',
  'Operations', 'Design', 'Legal', 'Support', 'Product',
];

const EditableCell = React.memo(function EditableCell({
  field,
  value,
  isEditing,
  onChange,
}: EditableCellProps) {
  const isNumeric = NUMERIC_FIELDS.includes(field);
  const isStatus = field === 'status';
  const isDepartment = field === 'department';

  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newVal = isNumeric ? parseFloat(e.target.value) || 0 : e.target.value;
      onChange(field, newVal);
    },
    [field, isNumeric, onChange]
  );

  const handleSelectChange = useCallback(
    (e: SelectChangeEvent) => {
      onChange(field, e.target.value);
    },
    [field, onChange]
  );

  if (!isEditing) {
    return (
      <TableCell sx={{ py: 0.75, fontSize: '0.875rem' }}>
        {field === 'salary'
          ? `$${Number(value).toLocaleString()}`
          : String(value)}
      </TableCell>
    );
  }

  if (isStatus) {
    return (
      <TableCell sx={{ py: 0.5 }}>
        <Select
          size="small"
          value={String(value)}
          onChange={handleSelectChange}
          sx={{ minWidth: 110 }}
        >
          {STATUS_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>{opt}</MenuItem>
          ))}
        </Select>
      </TableCell>
    );
  }

  if (isDepartment) {
    return (
      <TableCell sx={{ py: 0.5 }}>
        <Select
          size="small"
          value={String(value)}
          onChange={handleSelectChange}
          sx={{ minWidth: 130 }}
        >
          {DEPARTMENT_OPTIONS.map((opt) => (
            <MenuItem key={opt} value={opt}>{opt}</MenuItem>
          ))}
        </Select>
      </TableCell>
    );
  }

  return (
    <TableCell sx={{ py: 0.5 }}>
      <TextField
        size="small"
        type={isNumeric ? 'number' : 'text'}
        value={value}
        onChange={handleTextChange}
        sx={{ width: isNumeric ? 100 : field === 'email' ? 200 : 140 }}
        inputProps={isNumeric ? { min: 0 } : undefined}
      />
    </TableCell>
  );
});

export default EditableCell;
