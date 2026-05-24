import type { Employee } from '../types';

export interface FilterField {
  key: keyof Employee;
  label: string;
  placeholder: string;
}

export const FILTER_FIELDS: FilterField[] = [
  { key: 'name', label: 'Name', placeholder: 'Search name...' },
  { key: 'email', label: 'Email', placeholder: 'Search email...' },
  { key: 'department', label: 'Department', placeholder: 'Search dept...' },
  { key: 'role', label: 'Role', placeholder: 'Search role...' },
  { key: 'salary', label: 'Salary', placeholder: '>50000 or <80000' },
  { key: 'status', label: 'Status', placeholder: 'Active / Inactive' },
];
