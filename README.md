# Advanced Editable Data Table

A high-performance, feature-rich editable data table built with React + TypeScript + Vite.

## Features

- **Inline editing** — Edit text fields (name, email, department, role, join date, status) and numeric fields (salary, age) directly in the table
- **Per-row actions** — Save, Cancel, and Undo (reverts last save) per row
- **Virtual scrolling** — Renders 10,000+ rows efficiently using `react-window` (FixedSizeList)
- **Pagination fallback** — Toggle to paginated mode with configurable page sizes (25/50/100/200)
- **Multi-column sorting** — Click column headers to sort; multi-column priority shown by numbered badge; click again to toggle asc → desc → off
- **Advanced filtering** — Per-column text search; numeric filters support operators (`>50000`, `<=80000`, `=42`)
- **CSV export** — Exports the currently filtered/sorted dataset
- **Unsaved changes warning** — Toolbar badge + browser `beforeunload` prompt
- **Stats header** — Live summary cards (total records, average salary, department count)
- **Context + Reducer state** — All table state managed via `TableContext` + `tableReducer`

## Screenshots

### Virtual Scrolling View
![Virtual Scrolling Mode](src/assets/virtual.png)

### Paginated View
![Paginated Mode](src/assets/paginated.png)

### Interactive Demo
![Demo GIF](src/assets/dashborad.gif)

## Deliverables

✅ **GitHub repo or zip with source code** — Complete source code is included in this repository

✅ **README with:**
- **Setup instructions** — See [Setup](#setup) section below
- **Approach and decisions taken** — See [Architecture & Decisions](#architecture--decisions) section
- **Known limitations** — See [Known Limitations](#known-limitations) section

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── types/
│   └── index.ts                  # TypeScript interfaces (Employee, TableState, actions)
├── theme/
│   └── appTheme.ts               # MUI theme configuration
├── context/
│   ├── index.ts                  # Re-exports
│   ├── TableContext/
│   │   └── index.tsx             # React Context provider + useTable hook
│   └── tableReducer/
│       └── index.ts              # Pure reducer handling all table actions
├── utils/
│   ├── generateData.ts           # Generates 10,000 fake employee rows
│   ├── tableUtils.ts             # Filter, sort, and CSV export utilities
│   ├── appHeaderStats.ts         # Stat card config for AppHeader
│   ├── editableCellOptions.ts    # Dropdown options (department, status)
│   ├── editableRowConfig.ts      # Column field definitions for editable rows
│   ├── filterBarConfig.ts        # Filter input column config
│   ├── tableHeaderConfig.ts      # Column header definitions and sort config
│   ├── tableToolbarConfig.ts     # Toolbar button/view config
│   └── virtualisedBodyConfig.ts  # Row height and overscan config for react-window
└── components/
    ├── index.ts                  # Barrel exports
    ├── AppHeader/
    │   ├── index.tsx             # Header with app title and live stat cards
    │   └── StatCard.tsx          # Individual stat card (records / salary / depts)
    ├── DataTable/
    │   └── index.tsx             # Main container; toggles virtual/paginated mode
    ├── EditableCell/
    │   ├── index.tsx             # Cell switcher (input / select)
    │   ├── EditableInput.tsx     # Text and numeric input cell
    │   ├── DepartmentSelect.tsx  # Department dropdown cell
    │   └── StatusSelect.tsx      # Status dropdown cell
    ├── EditableRow/
    │   ├── index.tsx             # Full row with edit/save/cancel/undo logic
    │   ├── RowActions.tsx        # Save / Cancel / Undo action buttons
    │   ├── RowFieldsList.tsx     # Renders all editable cells for a row
    │   ├── RowIdCell.tsx         # Read-only ID cell
    │   └── StatusBadge.tsx       # Coloured status chip (read mode)
    ├── FilterBar/
    │   ├── index.tsx             # Collapsible filter panel container
    │   ├── FilterHeader.tsx      # Filter panel title and clear-all button
    │   └── FilterInputs.tsx      # Per-column filter input fields
    ├── TableHeader/
    │   ├── index.tsx             # Sticky column header row
    │   ├── HeaderCell.tsx        # Sortable individual header cell
    │   └── SortPriorityBadge.tsx # Numbered badge showing multi-sort priority
    ├── TableToolbar/
    │   ├── index.tsx             # Toolbar container
    │   ├── ExportCSVButton.tsx   # CSV export button
    │   ├── FiltersToggleButton.tsx  # Show/hide filter bar toggle
    │   ├── RowsPerPageSelect.tsx # Page-size selector (pagination mode)
    │   ├── SortChips.tsx         # Active sort chips with remove button
    │   ├── UnsavedChangesIndicator.tsx  # Badge warning of unsaved rows
    │   └── ViewToggleButtons.tsx # Virtual / Paginated mode toggle
    └── VirtualisedBody/
        ├── index.tsx             # react-window FixedSizeList wrapper
        └── VirtualRow.tsx        # Single virtualised row renderer
```

## Architecture & Decisions

| Decision | Rationale |
|---|---|
| **react-window FixedSizeList** | Only visible DOM rows (~12). All 10,000 rows stay in JS memory. Constant row height = O(1) scroll calculations. |
| **Context + useReducer** | Predictable state transitions. Avoids Redux boilerplate for a self-contained feature. |
| **Component subdirectories** | Each logical component lives in its own folder with co-located sub-components and a config util, keeping files small and responsibilities clear. |
| **Config utils per component** | Files like `filterBarConfig.ts`, `tableHeaderConfig.ts` etc. keep column/field definitions out of JSX, making them easy to extend. |
| **useMemo for filter/sort** | Recomputes only when data, filters, or sorts change — not on every render. |
| **React.memo on row/cell** | Prevents unaffected rows re-rendering when one row enters edit mode. |
| **Numeric filter operators** | `>`, `<`, `>=`, `<=`, `=` prefixes make salary/age filtering useful. |
| **Undo per row (one level)** | Last saved state stored per row; simple and predictable. |
| **Material UI v9** | Accessible components (TableSortLabel, Chip, Select) without custom ARIA. |

## Known Limitations

- **Undo is one-level per row** — only the most recent save per row can be undone
- **Fixed column widths** — required for react-window row virtualization to work outside standard tbody
- **Client-side only** — all 10,000 rows generated at startup; production would need server-side pagination
- **No row add/delete** — scope was inline editing of existing rows only
