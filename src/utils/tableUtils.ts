import type { Employee, FilterConfig, SortConfig } from '../types';

export function applyFilters(data: Employee[], filters: FilterConfig): Employee[] {
  const activeFilters = Object.entries(filters).filter(([, v]) => v.trim() !== '');
  if (activeFilters.length === 0) return data;

  return data.filter((row) =>
    activeFilters.every(([field, value]) => {
      const key = field as keyof Employee;
      const cellValue = row[key];
      if (typeof cellValue === 'number') {
        // Support >, <, = prefix for numeric filters
        const trimmed = value.trim();
        if (trimmed.startsWith('>=')) return cellValue >= parseFloat(trimmed.slice(2));
        if (trimmed.startsWith('<=')) return cellValue <= parseFloat(trimmed.slice(2));
        if (trimmed.startsWith('>')) return cellValue > parseFloat(trimmed.slice(1));
        if (trimmed.startsWith('<')) return cellValue < parseFloat(trimmed.slice(1));
        return cellValue === parseFloat(trimmed);
      }
      return String(cellValue).toLowerCase().includes(value.toLowerCase());
    })
  );
}

export function applySort(data: Employee[], sorts: SortConfig[]): Employee[] {
  if (sorts.length === 0) return data;

  return [...data].sort((a, b) => {
    for (const { key, direction } of sorts) {
      if (direction === null) continue;
      const aVal = a[key];
      const bVal = b[key];
      let cmp = 0;
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        cmp = aVal - bVal;
      } else {
        cmp = String(aVal).localeCompare(String(bVal));
      }
      if (cmp !== 0) return direction === 'asc' ? cmp : -cmp;
    }
    return 0;
  });
}

export function exportToCSV(data: Employee[], filename = 'table-export.csv') {
  const headers: (keyof Employee)[] = [
    'id', 'name', 'email', 'department', 'role', 'salary', 'age', 'joinDate', 'status',
  ];
  const csvRows = [
    headers.join(','),
    ...data.map((row) =>
      headers.map((h) => {
        const val = String(row[h]).replace(/"/g, '""');
        return `"${val}"`;
      }).join(',')
    ),
  ];
  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
