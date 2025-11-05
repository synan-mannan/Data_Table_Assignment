export interface RowData {
  id: string | number;
  [key: string]: any;
}

export interface ColumnConfig {
  field: string;
  headerName: string;
  width?: number;
  type?: 'string' | 'number' | 'date' | 'boolean';
  editable?: boolean;
  sortable?: boolean;
  filterable?: boolean;
}

export interface TableState {
  data: RowData[];
  columns: ColumnConfig[];
  visibleColumns: string[];
  searchQuery: string;
  page: number;
  pageSize: number;
  sortModel: { field: string; sort: 'asc' | 'desc' }[];
  loading: boolean;
}

export interface ThemeState {
  mode: 'light' | 'dark';
}
