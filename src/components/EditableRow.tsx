import React, { useCallback } from 'react';
import {
  TableRow,
  TableCell,
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import UndoIcon from '@mui/icons-material/Undo';
import type { Employee } from '../types';
import { useTable } from '../context/TableContext';
import EditableCell from './EditableCell';

interface EditableRowProps {
  row: Employee;
  style?: React.CSSProperties;
}

const STATUS_COLORS: Record<Employee['status'], 'success' | 'error' | 'warning'> = {
  Active: 'success',
  Inactive: 'error',
  'On Leave': 'warning',
};

const EDITABLE_FIELDS: (keyof Employee)[] = [
  'name', 'email', 'department', 'role', 'salary', 'age', 'joinDate', 'status',
];

const EditableRow = React.memo(function EditableRow({ row, style }: EditableRowProps) {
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

  return (
    <TableRow
      style={style}
      hover
      sx={{
        backgroundColor: isEditing ? 'action.selected' : undefined,
        '&:hover': { backgroundColor: isEditing ? 'action.selected' : undefined },
        display: style ? 'flex' : undefined,
        alignItems: style ? 'center' : undefined,
      }}
    >
      {/* ID cell — never editable */}
      <TableCell sx={{ py: 0.75, width: 60, minWidth: 60, fontSize: '0.875rem' }}>
        {row.id}
      </TableCell>

      {EDITABLE_FIELDS.map((field) => {
        const displayVal = isEditing ? (draft[field] ?? row[field]) : row[field];
        if (field === 'status' && !isEditing) {
          return (
            <TableCell key={field} sx={{ py: 0.75, width: fieldWidth(field), minWidth: fieldWidth(field) }}>
              <Chip
                label={String(row[field])}
                color={STATUS_COLORS[row.status]}
                size="small"
              />
            </TableCell>
          );
        }
        return (
          <EditableCell
            key={field}
            field={field}
            value={displayVal as string | number}
            isEditing={isEditing}
            onChange={handleChange}
          />
        );
      })}

      {/* Actions */}
      <TableCell sx={{ py: 0.5, width: 120, minWidth: 120 }}>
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
      </TableCell>
    </TableRow>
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
