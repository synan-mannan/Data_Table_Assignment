'use client';

import React from 'react';
import { Container, Typography, Box, Switch, FormControlLabel } from '@mui/material';
import DataTable from './DataTable';
import { useTheme } from '../hooks/useTheme';

const DataTableManager: React.FC = () => {
  const { mode, toggleTheme } = useTheme();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dynamic Data Table Manager
        </Typography>
        <FormControlLabel
          control={<Switch checked={mode === 'dark'} onChange={toggleTheme} />}
          label="Dark Mode"
        />
      </Box>
      <DataTable />
    </Container>
  );
};

export default DataTableManager;
