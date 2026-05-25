import React, { useCallback } from 'react';
import type { Employee } from '@/types';
import { EDITABLE_FIELDS } from '@/utils/editableRowConfig';
import EditableCell from '@/components/EditableCell';
import StatusBadge from './StatusBadge';

interface RowFieldsListProps {
  row: Employee;
  draft: Partial<Employee>;
  isEditing: boolean;
  virtual?: boolean;
  getCellWidth: (key: keyof Employee | 'actions' | 'id') => number;
  onFieldChange: (field: keyof Employee, value: string | number) => void;
}

const RowFieldsList = React.memo(function RowFieldsList({
  row,
  draft,
  isEditing,
  virtual = false,
  getCellWidth,
  onFieldChange,
}: RowFieldsListProps) {
  const handleChange = useCallback(
    (_field: keyof Employee, value: string | number) => {
      onFieldChange(_field, value);
    },
    [onFieldChange]
  );

  return (
    <>
      {EDITABLE_FIELDS.map((field) => {
        const displayVal = isEditing ? (draft[field] ?? row[field]) : row[field];
        
        // Status field has special rendering when not editing
        if (field === 'status' && !isEditing) {
          return (
            <StatusBadge
              key={field}
              status={row.status}
              virtual={virtual}
              width={getCellWidth(field)}
            />
          );
        }

        return (
          <EditableCell
            key={field}
            field={field}
            value={displayVal as string | number}
            isEditing={isEditing}
            onChange={handleChange}
            virtual={virtual}
            width={getCellWidth(field)}
          />
        );
      })}
    </>
  );
});

export default RowFieldsList;
