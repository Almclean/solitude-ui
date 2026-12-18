import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export interface CrystalColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  numeric?: boolean;
  render?: (row: T) => ReactNode;
}

export interface CrystalTableProps<T extends { id: string }> {
  caption: string;
  rows: T[];
  columns: CrystalColumn<T>[];
}

export function CrystalTable<T extends { id: string }>({
  caption,
  rows,
  columns,
}: CrystalTableProps<T>) {
  const [sortKey, setSortKey] = useState<(keyof T & string) | null>(null);
  const [sortDir, setSortDir] = useState<'ascending' | 'descending'>('ascending');

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const cmp =
        typeof av === 'number' && typeof bv === 'number'
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === 'ascending' ? cmp : -cmp;
    });
  }, [rows, sortKey, sortDir]);

  const toggleSort = (key: keyof T & string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'ascending' ? 'descending' : 'ascending'));
    } else {
      setSortKey(key);
      setSortDir('ascending');
    }
  };

  return (
    <div className="crystal-table-wrap" tabIndex={0} role="region" aria-label={caption}>
      <table className="crystal-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={col.sortable ? (isSorted ? sortDir : 'none') : undefined}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      className="crystal-table__sort-btn"
                      onClick={() => toggleSort(col.key)}
                    >
                      <span>{col.header}</span>
                      <span aria-hidden="true">
                        {isSorted ? (sortDir === 'ascending' ? '▲' : '▼') : '◇'}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={col.key} className={col.numeric ? 'tabular-mono' : undefined}>
                  {col.render ? col.render(row) : String(row[col.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
