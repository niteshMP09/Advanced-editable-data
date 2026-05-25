import React from 'react';
import type { ListChildComponentProps } from 'react-window';
import type { Employee } from '@/types';
import EditableRow from '@/components/EditableRow';

interface VirtualItemData {
  rows: Employee[];
  columnWidths: Record<string, number>;
}

const VirtualRow = React.memo(function VirtualRow({
  index,
  style,
  data,
}: ListChildComponentProps<VirtualItemData>) {
  const row = data.rows[index];
  return (
    <EditableRow
      key={row.id}
      row={row}
      style={style}
      virtual
      virtualColumnWidths={data.columnWidths}
    />
  );
});

export default VirtualRow;
export type { VirtualItemData };
