import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { RowData } from '../types/data';

export const exportToCSV = (data: RowData[], filename: string = 'data.csv') => {
  const csv = Papa.unparse(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};

export const importFromCSV = (file: File): Promise<RowData[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const data = results.data as RowData[];
        // Add unique IDs if not present
        const dataWithIds = data.map((row, index) => ({
          ...row,
          id: row.id || index + 1,
        }));
        resolve(dataWithIds);
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

export const downloadTemplateCSV = (columns: string[], filename: string = 'template.csv') => {
  const templateData = [columns];
  const csv = Papa.unparse(templateData);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};
