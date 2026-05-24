import type { Employee } from '../types';

export const NUMERIC_FIELDS: (keyof Employee)[] = ['salary', 'age'];

export const STATUS_OPTIONS: Employee['status'][] = ['Active', 'Inactive', 'On Leave'];

export const DEPARTMENT_OPTIONS = [
  'Engineering',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
  'Design',
  'Legal',
  'Support',
  'Product',
];
