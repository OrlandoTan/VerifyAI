import type { ReactNode } from 'react';

export interface DataTableRow {
  /** First cell of the row; becomes a row header (<th scope="row">). */
  header: string;
  cells: ReactNode[];
}

interface DataTableProps {
  /** Read by screen readers as the table's name, and shown above it. */
  caption: string;
  /** Column headings, including the first (row header) column. */
  columns: string[];
  rows: DataTableRow[];
}

/*
  Accessible table: caption, column headers and row headers, so screen readers
  announce e.g. "2009, Pedestrian deaths, 4,100" when moving between cells.
  Wide tables scroll sideways inside a focusable region, so keyboard users can
  scroll it with the arrow keys.
*/
export function DataTable({ caption, columns, rows }: DataTableProps) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <caption className="mb-2 text-left font-bold">{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="border-b-2 border-navy px-2 py-2 sm:px-3">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.header} className="border-b border-border">
              <th scope="row" className="px-2 py-2 sm:px-3">
                {row.header}
              </th>
              {row.cells.map((cell, index) => (
                <td key={index} className="px-2 py-2 sm:px-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
