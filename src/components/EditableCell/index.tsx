import React, { useCallback } from 'react';
import { TableCell, Box } from '@mui/material';
import type { Employee } from '../../types';
import StatusSelect from './StatusSelect';
import DepartmentSelect from './DepartmentSelect';
import EditableInput from './EditableInput';

interface EditableCellProps {
  field: keyof Employee;
  value: string | number;
  isEditing: boolean;
  onChange: (field: keyof Employee, value: string | number) => void;
  virtual?: boolean;
  width?: number;
}

const EditableCell = React.memo(function EditableCell({
  field,
  value,
  isEditing,
  onChange,
  virtual = false,
  width = 120,
}: EditableCellProps) {
  const isStatus = field === 'status';
  const isDepartment = field === 'department';

  const handleChange = useCallback(
    (newValue: string | number) => {
      onChange(field, newValue);
    },
    [field, onChange]
  );

  const CellWrapper = virtual ? Box : TableCell;

  if (!isEditing) {
    return (
      <CellWrapper sx={{ py: 0.75, px: 1, fontSize: '0.875rem', width, minWidth: width }}>
        {field === 'salary'
          ? `$${Number(value).toLocaleString()}`
          : String(value)}
      </CellWrapper>
    );
  }

  if (isStatus) {
    return (
      <StatusSelect
        value={value}
        onChange={handleChange}
        virtual={virtual}
        width={width}
      />
    );
  }

  if (isDepartment) {
    return (
      <DepartmentSelect
        value={value}
        onChange={handleChange}
        virtual={virtual}
        width={width}
      />
    );
  }

  return (
    <EditableInput
      field={field}
      value={value}
      onChange={handleChange}
      virtual={virtual}
      width={width}
    />
  );
});

export default EditableCell;
