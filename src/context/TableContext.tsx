import React, {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from 'react';
import type { TableState, TableAction, Employee } from '../types';
import { tableReducer } from './tableReducer';
import { generateData } from '../utils/generateData';
import { applyFilters, applySort } from '../utils/tableUtils';

interface TableContextValue {
  state: TableState;
  dispatch: React.Dispatch<TableAction>;
  processedData: Employee[];
  hasUnsavedChanges: boolean;
}

const TableContext = createContext<TableContextValue | null>(null);

const initialState: TableState = {
  data: generateData(10000),
  editState: {},
  history: [],
  sorts: [],
  filters: {},
  page: 0,
  pageSize: 50,
  useVirtualScroll: true,
};

export function TableProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(tableReducer, initialState);

  const hasUnsavedChanges = Object.keys(state.editState).length > 0;

  // Warn user before unload if unsaved changes
  const hasUnsavedRef = useRef(hasUnsavedChanges);
  useEffect(() => {
    hasUnsavedRef.current = hasUnsavedChanges;
  }, [hasUnsavedChanges]);

  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (hasUnsavedRef.current) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, []);

  const processedData = useMemo(() => {
    const filtered = applyFilters(state.data, state.filters);
    return applySort(filtered, state.sorts);
  }, [state.data, state.filters, state.sorts]);

  const value = useMemo(
    () => ({ state, dispatch, processedData, hasUnsavedChanges }),
    [state, dispatch, processedData, hasUnsavedChanges]
  );

  return <TableContext.Provider value={value}>{children}</TableContext.Provider>;
}

export function useTable(): TableContextValue {
  const ctx = useContext(TableContext);
  if (!ctx) throw new Error('useTable must be used within TableProvider');
  return ctx;
}
