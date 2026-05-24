import type { Employee } from '../types';

export interface Column {
  key: keyof Employee | 'actions';
  label: string;
  sortable: boolean;
  width: number;
}

export const COLUMNS: Column[] = [
  { key: 'id', label: 'ID', sortable: true, width: 60 },
  { key: 'name', label: 'Name', sortable: true, width: 160 },
  { key: 'email', label: 'Email', sortable: true, width: 220 },
  { key: 'department', label: 'Department', sortable: true, width: 130 },
  { key: 'role', label: 'Role', sortable: true, width: 150 },
  { key: 'salary', label: 'Salary', sortable: true, width: 110 },
  { key: 'age', label: 'Age', sortable: true, width: 70 },
  { key: 'joinDate', label: 'Join Date', sortable: true, width: 110 },
  { key: 'status', label: 'Status', sortable: true, width: 110 },
  { key: 'actions', label: 'Actions', sortable: false, width: 120 },
];
