import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('fr-MA', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amount) + ' dh';
}

export function downloadCSV(data: any[], filename: string) {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const processCell = (cell: any) => {
    let cellString = cell === null || cell === undefined ? '' : String(cell);
    if (cellString.includes(',') || cellString.includes('"') || cellString.includes('\n')) {
      cellString = `"${cellString.replace(/"/g, '""')}"`;
    }
    return cellString;
  };

  const csvRows = [
    headers.join(','),
    ...data.map(row => headers.map(header => processCell(row[header])).join(','))
  ];

  const csvString = csvRows.join('\n');
  const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
