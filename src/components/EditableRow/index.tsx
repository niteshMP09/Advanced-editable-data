import React, { useCallback, useMemo } from 'react';
import { TableRow, Box } from '@mui/material';
import type { Employee } from '../../types';
import { useTable } from '../../context/TableContext';
import { getFieldWidth, SPECIAL_CELL_WIDTHS } from '../../utils/editableRowConfig';
import RowIdCell from './RowIdCell';
import RowFieldsList from './RowFieldsList';
import RowActions from './RowActions';

interface EditableRowProps {
  row: Employee;
  style?: React.CSSProperties;
  virtual?: boolean;
  virtualColumnWidths?: Record<string, number>;
}

const EditableRow = React.memo(function EditableRow({
  row,
  style,
  virtual = false,
  virtualColumnWidths,
}: EditableRowProps) {
  const { state, dispatch } = useTable();
  const isEditing = row.id in state.editState;
  const draft = (state.editState[row.id] ?? row) as Partial<Employee>;
  const hasHistory = state.history.some((h) => h.rowId === row.id);

  // Memoize action callbacks
  const startEdit = useCallback(
    () => dispatch({ type: 'START_EDIT', rowId: row.id }),
    [dispatch, row.id]
  );
  const saveRow = useCallback(
    () => dispatch({ type: 'SAVE_ROW', rowId: row.id }),
    [dispatch, row.id]
  );
  const cancelEdit = useCallback(
    () => dispatch({ type: 'CANCEL_EDIT', rowId: row.id }),
    [dispatch, row.id]
  );
  const undoRow = useCallback(
    () => dispatch({ type: 'UNDO_ROW', rowId: row.id }),
    [dispatch, row.id]
  );

  const handleChange = useCallback(
    (field: keyof Employee, value: string | number) => {
      dispatch({ type: 'UPDATE_CELL', rowId: row.id, field, value });
    },
    [dispatch, row.id]
  );

  // Memoize row styling
  const rowSx = useMemo(
    () => ({
      backgroundColor: isEditing ? 'action.selected' : 'background.paper',
      '&:hover': {
        backgroundColor: isEditing ? 'action.selected' : 'action.hover',
      },
      display: style ? 'flex' : undefined,
      alignItems: style ? 'center' : undefined,
      borderBottom: '1px solid',
      borderColor: 'divider',
    }),
    [isEditing, style]
  );

  // Memoize getCellWidth function
  const getCellWidth = useCallback(
    (key: keyof Employee | 'actions' | 'id') => {
      if (virtual && virtualColumnWidths?.[key]) {
        return virtualColumnWidths[key];
      }
      if (key === 'actions') return SPECIAL_CELL_WIDTHS.actions;
      if (key === 'id') return SPECIAL_CELL_WIDTHS.id;
      return getFieldWidth(key as keyof Employee);
    },
    [virtual, virtualColumnWidths]
  );

  const RowWrapper = virtual ? Box : TableRow;

  return (
    <RowWrapper
      style={style}
      hover={virtual ? undefined : true}
      sx={{ ...rowSx, width: '100%' }}
    >
      <RowIdCell
        id={row.id}
        virtual={virtual}
        width={getCellWidth('id')}
      />

      <RowFieldsList
        row={row}
        draft={draft}
        isEditing={isEditing}
        virtual={virtual}
        getCellWidth={getCellWidth}
        onFieldChange={handleChange}
      />

      <RowActions
        isEditing={isEditing}
        hasHistory={hasHistory}
        virtual={virtual}
        width={getCellWidth('actions')}
        onStartEdit={startEdit}
        onSave={saveRow}
        onCancel={cancelEdit}
        onUndo={undoRow}
      />
    </RowWrapper>
  );
});

export default EditableRow;
