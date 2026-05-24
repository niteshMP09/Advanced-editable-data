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
- **Context + Reducer state** — All table state managed via `TableContext` + `tableReducer`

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
├── types/           # TypeScript interfaces (Employee, TableState, actions)
├── context/
│   ├── TableContext.tsx   # React Context provider + useTable hook
│   └── tableReducer.ts   # Pure reducer handling all table actions
├── utils/
│   ├── generateData.ts   # Generates 10,000 fake employee rows
│   └── tableUtils.ts     # Filter, sort, and CSV export utilities
└── components/
    ├── DataTable.tsx        # Main container; toggles virtual/paginated mode
    ├── TableToolbar.tsx     # Top bar: title, mode toggle, unsaved warning, CSV export
    ├── FilterBar.tsx        # Filter inputs per column
    ├── TableHeader.tsx      # Sticky headers with multi-sort labels
    ├── EditableRow.tsx      # Single row with edit/save/cancel/undo buttons
    ├── EditableCell.tsx     # Cell: text input, number input, or select dropdown
    └── VirtualizedBody.tsx  # react-window FixedSizeList wrapper
```

## Architecture & Decisions

| Decision | Rationale |
|---|---|
| **react-window FixedSizeList** | Only visible DOM rows (~12). All 10,000 rows stay in JS memory. Constant row height = O(1) scroll calculations. |
| **Context + useReducer** | Predictable state transitions. Avoids Redux boilerplate for a self-contained feature. |
| **useMemo for filter/sort** | Recomputes only when data, filters, or sorts change — not on every render. |
| **React.memo on row/cell** | Prevents unaffected rows re-rendering when one row enters edit mode. |
| **Numeric filter operators** | `>`, `<`, `>=`, `<=`, `=` prefixes make salary/age filtering useful. |
| **Undo per row (one level)** | Last 50 saves stored in history; simple and predictable. |
| **Material UI** | Accessible components (TableSortLabel, Chip, Select) without custom ARIA. |

## Known Limitations

- **Undo is one-level per row** — only the most recent save per row can be undone
- **Fixed column widths** — required for react-window row virtualization to work outside standard tbody
- **Client-side only** — all 10,000 rows generated at startup; production would need server-side pagination
- **No row add/delete** — scope was inline editing of existing rows only

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
