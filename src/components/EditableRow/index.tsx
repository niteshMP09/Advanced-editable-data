import React, { useCallback } from 'react';
import {
  TableRow,
  TableCell,
  Box,
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import UndoIcon from '@mui/icons-material/Undo';
import type { Employee } from '../../types';
import { useTable } from '../../context/TableContext';
import EditableCell from '../EditableCell';

interface EditableRowProps {
  row: Employee;
  style?: React.CSSProperties;
  virtual?: boolean;
  virtualColumnWidths?: Record<string, number>;
}

const STATUS_COLORS: Record<Employee['status'], 'success' | 'error' | 'warning'> = {
  Active: 'success',
  Inactive: 'error',
  'On Leave': 'warning',
};

const EDITABLE_FIELDS: (keyof Employee)[] = [
  'name', 'email', 'department', 'role', 'salary', 'age', 'joinDate', 'status',
];

const EditableRow = React.memo(function EditableRow({ row, style, virtual = false, virtualColumnWidths }: EditableRowProps) {
  const { state, dispatch } = useTable();
  const isEditing = row.id in state.editState;
  const draft = state.editState[row.id] ?? row;
  const hasHistory = state.history.some((h) => h.rowId === row.id);

  const startEdit = useCallback(() => dispatch({ type: 'START_EDIT', rowId: row.id }), [dispatch, row.id]);
  const saveRow = useCallback(() => dispatch({ type: 'SAVE_ROW', rowId: row.id }), [dispatch, row.id]);
  const cancelEdit = useCallback(() => dispatch({ type: 'CANCEL_EDIT', rowId: row.id }), [dispatch, row.id]);
  const undoRow = useCallback(() => dispatch({ type: 'UNDO_ROW', rowId: row.id }), [dispatch, row.id]);

  const handleChange = useCallback(
    (field: keyof Employee, value: string | number) => {
      dispatch({ type: 'UPDATE_CELL', rowId: row.id, field, value });
    },
    [dispatch, row.id]
  );

  const rowSx = {
    backgroundColor: isEditing ? 'action.selected' : 'background.paper',
    '&:hover': { backgroundColor: isEditing ? 'action.selected' : 'action.hover' },
    display: style ? 'flex' : undefined,
    alignItems: style ? 'center' : undefined,
    borderBottom: '1px solid',
    borderColor: 'divider',
  };

  const RowWrapper = virtual ? Box : TableRow;
  const StaticCell = virtual ? Box : TableCell;
  const getCellWidth = (key: keyof Employee | 'actions' | 'id') => {
    if (virtual && virtualColumnWidths?.[key]) return virtualColumnWidths[key];
    if (key === 'actions') return 120;
    if (key === 'id') return 60;
    return fieldWidth(key as keyof Employee);
  };

  return (
    <RowWrapper
      style={style}
      hover={virtual ? undefined : true}
      sx={{ ...rowSx, width: '100%' }}
    >
      {/* ID cell — never editable */}
      <StaticCell sx={{ py: 0.75, px: 1, width: getCellWidth('id'), minWidth: getCellWidth('id'), fontSize: '0.875rem' }}>
        {row.id}
      </StaticCell>

      {EDITABLE_FIELDS.map((field) => {
        const displayVal = isEditing ? (draft[field] ?? row[field]) : row[field];
        if (field === 'status' && !isEditing) {
          return (
            <StaticCell key={field} sx={{ py: 0.75, px: 1, width: getCellWidth(field), minWidth: getCellWidth(field) }}>
              <Chip
                label={String(row[field])}
                color={STATUS_COLORS[row.status]}
                size="small"
              />
            </StaticCell>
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

      {/* Actions */}
      <StaticCell sx={{ py: 0.5, px: 1, width: getCellWidth('actions'), minWidth: getCellWidth('actions'), display: 'flex', alignItems: 'center' }}>
        {isEditing ? (
          <>
            <Tooltip title="Save">
              <IconButton size="small" color="primary" onClick={saveRow}>
                <SaveIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Cancel">
              <IconButton size="small" color="error" onClick={cancelEdit}>
                <CancelIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </>
        ) : (
          <>
            <Tooltip title="Edit">
              <IconButton size="small" onClick={startEdit}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            {hasHistory && (
              <Tooltip title="Undo last save">
                <IconButton size="small" color="warning" onClick={undoRow}>
                  <UndoIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </>
        )}
      </StaticCell>
    </RowWrapper>
  );
});

function fieldWidth(field: keyof Employee): number {
  const widths: Partial<Record<keyof Employee, number>> = {
    name: 160,
    email: 220,
    department: 130,
    role: 150,
    salary: 110,
    age: 70,
    joinDate: 110,
    status: 110,
  };
  return widths[field] ?? 120;
}

export default EditableRow;
