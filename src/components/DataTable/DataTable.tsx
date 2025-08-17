import React, { useState } from "react";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(new Set());
  const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: "asc" | "desc" } | null>(null);

  const toggleRow = (id: string | number, row: T) => {
    const updated = new Set(selectedRows);
    if (updated.has(id)) {
      updated.delete(id);
    } else {
      updated.add(id);
    }
    setSelectedRows(updated);
    onRowSelect?.(data.filter((d) => updated.has(d.id)));
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortConfig.key];
      const valB = b[sortConfig.key];
      if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const handleSort = (col: Column<T>) => {
    if (!col.sortable) return;
    setSortConfig((prev) =>
      prev && prev.key === col.dataIndex && prev.direction === "asc"
        ? { key: col.dataIndex, direction: "desc" }
        : { key: col.dataIndex, direction: "asc" }
    );
  };

  return (
    <div className="w-full border rounded-lg shadow-sm overflow-hidden">
      {loading ? (
        <div className="p-6 text-center text-gray-500 animate-pulse" role="status" aria-live="polite">
          Loading...
        </div>
      ) : data.length === 0 ? (
        <div className="p-6 text-center text-gray-500" role="status" aria-live="polite">
          No data available
        </div>
      ) : (
        <table className="w-full border-collapse text-left" role="table">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr role="row">
              {selectable && <th className="px-4 py-2" scope="col" aria-label="Select row"></th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-2 cursor-pointer select-none text-gray-700 dark:text-gray-200"
                  onClick={() => handleSort(col)}
                  scope="col"
                  role="columnheader"
                  aria-sort={
                    sortConfig?.key === col.dataIndex
                      ? sortConfig.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  {col.title}
                  {col.sortable &&
                    (sortConfig?.key === col.dataIndex ? (
                      sortConfig.direction === "asc" ? " 🔼" : " 🔽"
                    ) : (
                      " ↕️"
                    ))}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr
                key={row.id}
                role="row"
                className="border-t hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      aria-label={`Select row ${row.id}`}
                      checked={selectedRows.has(row.id)}
                      onChange={() => toggleRow(row.id, row)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-4 py-2 text-gray-800 dark:text-gray-100"
                    role="cell"
                  >
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

