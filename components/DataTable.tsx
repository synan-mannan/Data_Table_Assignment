'use client';

import React, { useState, useMemo } from 'react';
import {
  DataGrid,
  GridColDef,
  GridRowsProp,
  GridToolbar,
  GridPaginationModel,
  GridSortModel,
} from '@mui/x-data-grid';
import { Box, TextField, Button, IconButton, Paper } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import {
  setData,
  setSearchQuery,
  setPage,
  setPageSize,
  setSortModel,
  updateRow,
  deleteRow,
  addRow,
} from '../redux/slices/dataSlice';
import ManageColumnsModal from './ManageColumnsModal';
import { exportToCSV, importFromCSV } from '../utils/csvUtils';
import { RowData } from '../types/data';
import SettingsIcon from '@mui/icons-material/Settings';
import AddIcon from '@mui/icons-material/Add';
import UploadIcon from '@mui/icons-material/Upload';
import DownloadIcon from '@mui/icons-material/Download';

const DataTable: React.FC = () => {
  const dispatch = useDispatch();
  const { data, columns, visibleColumns, searchQuery, page, pageSize, sortModel } = useSelector(
    (state: RootState) => state.data
  );

  const [modalOpen, setModalOpen] = useState(false);

  // Filter columns based on visibleColumns
  const visibleColumnDefs: GridColDef[] = useMemo(() => {
    return columns
      .filter(col => visibleColumns.includes(col.field))
      .map(col => ({
        field: col.field,
        headerName: col.headerName,
        width: col.width || 150,
        type: col.type,
        editable: col.editable,
        sortable: col.sortable !== false,
        filterable: col.filterable !== false,
      }));
  }, [columns, visibleColumns]);

  // Filter and search data
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    return data.filter(row =>
      Object.values(row).some(value =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }, [data, searchQuery]);

  // Sort the filtered data
  const sortedData = useMemo(() => {
    if (!sortModel || sortModel.length === 0) return filteredData;
    const sorted = [...filteredData].sort((a, b) => {
      for (const sort of sortModel) {
        const field = sort.field;
        const sortDirection = sort.sort;
        const aValue = a[field as keyof typeof a];
        const bValue = b[field as keyof typeof b];
        let comparison = 0;
        if (aValue < bValue) comparison = -1;
        else if (aValue > bValue) comparison = 1;
        if (comparison !== 0) {
          return sortDirection === 'asc' ? comparison : -comparison;
        }
      }
      return 0;
    });
    return sorted;
  }, [filteredData, sortModel]);

  const rows: GridRowsProp = sortedData;

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(event.target.value));
  };

  const handlePaginationModelChange = (model: GridPaginationModel) => {
    dispatch(setPage(model.page));
    dispatch(setPageSize(model.pageSize));
  };

  const handleSortModelChange = (model: GridSortModel) => {
    const mappedModel = model.map(item => ({
      field: item.field,
      sort: item.sort as 'asc' | 'desc',
    }));
    dispatch(setSortModel(mappedModel));
  };

  const handleCellEditCommit = (params: any) => {
    dispatch(updateRow({ id: params.id, data: { [params.field]: params.value } }));
  };

  const handleDeleteRow = (id: string | number) => {
    dispatch(deleteRow(id));
  };
  // const [idstate, setidstate] = useState(1);
  const randomId = function(length = 6) {
  return Math.random().toString(36).substring(2, length+2);
};
  const handleAddRow = () => {
    const randomid = randomId(6)
    const newRow: RowData = {
      id: randomid,
      name: '',
      age: 0,
      email: '',
      status: 'Active',
    };
    // setidstate(idstate+1);
    dispatch(addRow(newRow));
  };

  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      importFromCSV(file).then(importedData => {
        // For simplicity, replace all data. In a real app, you might want to append or merge
        dispatch(setData(importedData));
      });
    }
  };

  const handleExportCSV = () => {
    exportToCSV(filteredData);
  };

  // Add actions column
  const columnsWithActions: GridColDef[] = [
    ...visibleColumnDefs,
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: (params) => (
        <Button
          variant="outlined"
          color="error"
          size="small"
          onClick={() => handleDeleteRow(params.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <Paper sx={{ height: 600, width: '100%', p: 2 }}>
      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={handleSearchChange}
          sx={{ minWidth: 200 }}
        />
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddRow}
        >
          Add Row
        </Button>
        <Button
          variant="outlined"
          startIcon={<UploadIcon />}
          component="label"
        >
          Import CSV
          <input
            type="file"
            accept=".csv"
            hidden
            onChange={handleImportCSV}
          />
        </Button>
        <Button
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={handleExportCSV}
        >
          Export CSV
        </Button>
        <IconButton onClick={() => setModalOpen(true)}>
          <SettingsIcon />
        </IconButton>
      </Box>

      <DataGrid
        rows={rows}
        columns={columnsWithActions}
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={handlePaginationModelChange}
        sortModel={sortModel}
        onSortModelChange={handleSortModelChange}
        processRowUpdate={(newRow, oldRow) => {
          dispatch(updateRow({ id: newRow.id, data: newRow }));
          return newRow;
        }}
        onProcessRowUpdateError={(error) => console.error('Row update error:', error)}
        slots={{ toolbar: GridToolbar }}
        slotProps={{
          toolbar: {
            showQuickFilter: false, // We have our own search
          },
        }}
        paginationMode="client"
        sortingMode="client"
        pageSizeOptions={[5, 10, 25]}
        autoHeight={false}
        sx={{ border: 0, height: 400 }}
      />

      <ManageColumnsModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </Paper>
  );
};

export default DataTable;
