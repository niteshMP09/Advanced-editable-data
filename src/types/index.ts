export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  city: string;
  role: string;
  salary: number;
  age: number;
  joinDate: string;
  status: 'Active' | 'Inactive' | 'On Leave';
}

export type SortDirection = 'asc' | 'desc' | null;

export interface SortConfig {
  key: keyof Employee;
  direction: SortDirection;
}

export interface FilterConfig {
  [key: string]: string;
}

export interface EditState {
  [rowId: number]: Partial<Employee>;
}

export interface HistoryEntry {
  rowId: number;
  previous: Partial<Employee>;
}

export interface TableState {
  data: Employee[];
  editState: EditState;
  history: HistoryEntry[];
  sorts: SortConfig[];
  filters: FilterConfig;
  page: number;
  pageSize: number;
  useVirtualScroll: boolean;
}

export type TableAction =
  | { type: 'START_EDIT'; rowId: number }
  | { type: 'UPDATE_CELL'; rowId: number; field: keyof Employee; value: string | number }
  | { type: 'SAVE_ROW'; rowId: number }
  | { type: 'CANCEL_EDIT'; rowId: number }
  | { type: 'UNDO_ROW'; rowId: number }
  | { type: 'SET_SORT'; key: keyof Employee }
  | { type: 'REMOVE_SORT'; key: keyof Employee }
  | { type: 'CLEAR_SORTS' }
  | { type: 'SET_FILTER'; field: string; value: string }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'SET_PAGE'; page: number }
  | { type: 'SET_PAGE_SIZE'; pageSize: number }
  | { type: 'TOGGLE_VIRTUAL_SCROLL' };
