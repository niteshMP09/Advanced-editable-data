import React from 'react';
import { Box, TableCell, IconButton, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import UndoIcon from '@mui/icons-material/Undo';

interface RowActionsProps {
  isEditing: boolean;
  hasHistory: boolean;
  virtual?: boolean;
  width?: number;
  onStartEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onUndo: () => void;
}

const RowActions = React.memo(function RowActions({
  isEditing,
  hasHistory,
  virtual = false,
  width = 120,
  onStartEdit,
  onSave,
  onCancel,
  onUndo,
}: RowActionsProps) {
  const CellWrapper = virtual ? Box : TableCell;

  return (
    <CellWrapper sx={{ py: 0.5, px: 1, width, minWidth: width, display: 'flex', alignItems: 'center' }}>
      {isEditing ? (
        <>
          <Tooltip title="Save">
            <IconButton size="small" color="primary" onClick={onSave}>
              <SaveIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Cancel">
            <IconButton size="small" color="error" onClick={onCancel}>
              <CancelIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </>
      ) : (
        <>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={onStartEdit}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {hasHistory && (
            <Tooltip title="Undo last save">
              <IconButton size="small" color="warning" onClick={onUndo}>
                <UndoIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </>
      )}
    </CellWrapper>
  );
});

export default RowActions;
