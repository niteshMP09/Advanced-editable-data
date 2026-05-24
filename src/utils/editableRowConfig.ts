import type { Employee } from '../types';

export const STATUS_COLORS: Record<Employee['status'], 'success' | 'error' | 'warning'> = {
  Active: 'success',
  Inactive: 'error',
  'On Leave': 'warning',
};

export const EDITABLE_FIELDS: (keyof Employee)[] = [
  'name',
  'email',
  'department',
  'role',
  'salary',
  'age',
  'joinDate',
  'status',
];

const FIELD_WIDTHS: Partial<Record<keyof Employee, number>> = {
  name: 160,
  email: 220,
  department: 130,
  role: 150,
  salary: 110,
  age: 70,
  joinDate: 110,
  status: 110,
};

export function getFieldWidth(field: keyof Employee): number {
  return FIELD_WIDTHS[field] ?? 120;
}

export const SPECIAL_CELL_WIDTHS = {
  id: 60,
  actions: 120,
} as const;
