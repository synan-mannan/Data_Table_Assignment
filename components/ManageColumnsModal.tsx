'use client';

import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  FormLabel,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../redux/store';
import { setVisibleColumns } from '../redux/slices/dataSlice';

interface ManageColumnsModalProps {
  open: boolean;
  onClose: () => void;
}

const ManageColumnsModal: React.FC<ManageColumnsModalProps> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const { columns, visibleColumns } = useSelector((state: RootState) => state.data);

  const handleColumnToggle = (field: string) => {
    const newVisibleColumns = visibleColumns.includes(field)
      ? visibleColumns.filter(col => col !== field)
      : [...visibleColumns, field];
    dispatch(setVisibleColumns(newVisibleColumns));
  };

  const handleSelectAll = () => {
    dispatch(setVisibleColumns(columns.map(col => col.field)));
  };

  const handleDeselectAll = () => {
    dispatch(setVisibleColumns([]));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        <FormControl component="fieldset">
          <FormLabel component="legend">Select columns to display:</FormLabel>
          <FormGroup>
            {columns.map((column) => (
              <FormControlLabel
                key={column.field}
                control={
                  <Checkbox
                    checked={visibleColumns.includes(column.field)}
                    onChange={() => handleColumnToggle(column.field)}
                  />
                }
                label={column.headerName}
              />
            ))}
          </FormGroup>
        </FormControl>
        <div style={{ marginTop: 16 }}>
          <Button onClick={handleSelectAll} variant="outlined" size="small">
            Select All
          </Button>
          <Button onClick={handleDeselectAll} variant="outlined" size="small" style={{ marginLeft: 8 }}>
            Deselect All
          </Button>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ManageColumnsModal;
