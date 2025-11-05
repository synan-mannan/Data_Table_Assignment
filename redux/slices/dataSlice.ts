import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableState, RowData, ColumnConfig } from '../../types/data';
import { set } from 'react-hook-form';

const initialState: TableState = {
  data: [
    { id: "xxxxx1", name: 'John Doe', age: 30, email: 'john@example.com', status: 'Active' },
    { id: "xxxxx2", name: 'Jane Smith', age: 25, email: 'jane@example.com', status: 'Inactive' },
    { id: "xxxxx3", name: 'Bob Johnson', age: 35, email: 'bob@example.com', status: 'Active' },
  ],
  columns: [
    { field: 'id', headerName: 'ID', width: 70, type: 'string' },
    { field: 'name', headerName: 'Name', width: 150, editable: true },
    { field: 'age', headerName: 'Age', width: 90, type: 'number', editable: true },
    { field: 'email', headerName: 'Email', width: 200, editable: true },
    { field: 'status', headerName: 'Status', width: 120, editable: true },
  ],
  visibleColumns: ['id', 'name', 'age', 'email', 'status'],
  searchQuery: '',
  page: 0,
  pageSize: 10,
  sortModel: [],
  loading: false,
  
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<RowData[]>) => {
      state.data = action.payload;
    },
    addRow: (state, action: PayloadAction<RowData>) => {
        const id = action.payload.id;
            state.data.push(action.payload);
      
    },
    updateRow: (state, action: PayloadAction<{ id: string | number; data: Partial<RowData> }>) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = { ...state.data[index], ...action.payload.data };
      }
    },
    deleteRow: (state, action: PayloadAction<string | number>) => {
      state.data = state.data.filter(row => row.id !== action.payload);
    },
    setColumns: (state, action: PayloadAction<ColumnConfig[]>) => {
      state.columns = action.payload;
    },
    setVisibleColumns: (state, action: PayloadAction<string[]>) => {
      state.visibleColumns = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 0; // Reset to first page on search
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
      state.page = 0; // Reset to first page on page size change
    },
    setSortModel: (state, action: PayloadAction<{ field: string; sort: 'asc' | 'desc' }[]>) => {
      state.sortModel = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setData,
  addRow,
  updateRow,
  deleteRow,
  setColumns,
  setVisibleColumns,
  setSearchQuery,
  setPage,
  setPageSize,
  setSortModel,
  setLoading,
} = dataSlice.actions;

export default dataSlice.reducer;
