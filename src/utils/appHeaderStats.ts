export type AppHeaderStatValueKey = 'total' | 'avgSalary' | 'departments';
export type AppHeaderStatIconKey = 'records' | 'salary' | 'departments';

export interface AppHeaderStatItem {
  valueKey: AppHeaderStatValueKey;
  iconKey: AppHeaderStatIconKey;
  label: string;
  iconBg: string;
  iconColor: string;
}

export const APP_HEADER_STAT_ITEMS: AppHeaderStatItem[] = [
  {
    valueKey: 'total',
    iconKey: 'records',
    label: 'Total Records',
    iconBg: '#eef2ff',
    iconColor: '#6b7280',
  },
  {
    valueKey: 'avgSalary',
    iconKey: 'salary',
    label: 'Avg Salary',
    iconBg: '#f0fdf4',
    iconColor: '#16a34a',
  },
  {
    valueKey: 'departments',
    iconKey: 'departments',
    label: 'Departments',
    iconBg: '#faf5ff',
    iconColor: '#9333ea',
  },
];
