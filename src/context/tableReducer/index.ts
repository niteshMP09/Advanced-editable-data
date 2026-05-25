import type { TableState, TableAction, Employee } from '../../types';

export function tableReducer(state: TableState, action: TableAction): TableState {
  switch (action.type) {
    case 'START_EDIT': {
      const row = state.data.find((r) => r.id === action.rowId);
      if (!row) return state;
      return {
        ...state,
        editState: { ...state.editState, [action.rowId]: { ...row } },
      };
    }

    case 'UPDATE_CELL': {
      const draft = state.editState[action.rowId] ?? {};
      return {
        ...state,
        editState: {
          ...state.editState,
          [action.rowId]: { ...draft, [action.field]: action.value },
        },
      };
    }

    case 'SAVE_ROW': {
      const edits = state.editState[action.rowId];
      if (!edits) return state;

      const previousRow = state.data.find((r) => r.id === action.rowId);
      if (!previousRow) return state;

      // Snapshot previous values of only changed fields
      const changedFields: Partial<Employee> = {};
      (Object.keys(edits) as (keyof Employee)[]).forEach((k) => {
        if (edits[k] !== previousRow[k]) {
          (changedFields as Record<string, unknown>)[k] = previousRow[k];
        }
      });

      const newEditState = { ...state.editState };
      delete newEditState[action.rowId];

      return {
        ...state,
        data: state.data.map((r) =>
          r.id === action.rowId ? { ...r, ...edits } : r
        ),
        editState: newEditState,
        history: [{ rowId: action.rowId, previous: changedFields }, ...state.history.slice(0, 49)],
      };
    }

    case 'CANCEL_EDIT': {
      const newEditState = { ...state.editState };
      delete newEditState[action.rowId];
      return { ...state, editState: newEditState };
    }

    case 'UNDO_ROW': {
      const entry = state.history.find((h) => h.rowId === action.rowId);
      if (!entry) return state;
      return {
        ...state,
        data: state.data.map((r) =>
          r.id === action.rowId ? { ...r, ...entry.previous } : r
        ),
        history: state.history.filter((h) => h !== entry),
      };
    }

    case 'SET_SORT': {
      const existingIndex = state.sorts.findIndex((s) => s.key === action.key);
      let newSorts = [...state.sorts];
      if (existingIndex === -1) {
        newSorts = [...newSorts, { key: action.key, direction: 'asc' }];
      } else {
        const current = newSorts[existingIndex];
        if (current.direction === 'asc') {
          newSorts[existingIndex] = { key: action.key, direction: 'desc' };
        } else if (current.direction === 'desc') {
          newSorts.splice(existingIndex, 1);
        }
      }
      return { ...state, sorts: newSorts, page: 0 };
    }

    case 'REMOVE_SORT':
      return { ...state, sorts: state.sorts.filter((s) => s.key !== action.key), page: 0 };

    case 'CLEAR_SORTS':
      return { ...state, sorts: [], page: 0 };

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.field]: action.value },
        page: 0,
      };

    case 'CLEAR_FILTERS':
      return { ...state, filters: {}, page: 0 };

    case 'SET_PAGE':
      return { ...state, page: action.page };

    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.pageSize, page: 0 };

    case 'TOGGLE_VIRTUAL_SCROLL':
      return { ...state, useVirtualScroll: !state.useVirtualScroll, page: 0 };

    default:
      return state;
  }
}
