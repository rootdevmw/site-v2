"use client";

import type { ReactNode } from "react";

type Column<T> = {
  header: string;
  accessor?: keyof T;
  render?: (row: T) => ReactNode;
};

type TableProps<T> = {
  data: T[];
  columns: Column<T>[];
  isLoading?: boolean;
  emptyMessage: string;
  ariaLabel?: string;
  onRowClick?: (row: T) => void;
  actions?: (row: T) => ReactNode;
};

function SkeletonRows({ cols }: { cols: number }) {
  return (
    <>
      {[1, 2, 3, 4].map((row) => (
        <tr key={row} aria-hidden="true">
          {Array.from({ length: cols }).map((_, column) => (
            <td key={column}>
              <div
                className="model-table-skeleton motion-safe:animate-pulse"
                style={{ width: `${60 + ((row * column * 17) % 30)}%` }}
              />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export function Table<T extends { id: string | number }>({
  data,
  columns,
  isLoading,
  emptyMessage,
  ariaLabel = "Records table",
  onRowClick,
  actions,
}: TableProps<T>) {
  const totalCols = columns.length + (actions ? 1 : 0);

  if (!isLoading && (!data || data.length === 0)) {
    return (
      <div className="model-table-shell px-6 py-12 text-center" role="status">
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          {emptyMessage}
        </p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Nothing to show yet.
        </p>
      </div>
    );
  }

  return (
    <div className="model-table-shell">
      <div
        role="region"
        aria-label={ariaLabel + ". Scroll horizontally to view all columns."}
        tabIndex={0}
        className="model-table-scroll"
      >
        <table
          className="model-table"
          style={{ minWidth: `${totalCols * 8.5}rem` }}
          aria-busy={Boolean(isLoading)}
        >
          <caption className="sr-only">{ariaLabel}</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.header} scope="col">
                  {column.header}
                </th>
              ))}
              {actions && (
                <th scope="col" className="text-right">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <SkeletonRows cols={totalCols} />
            ) : (
              data.map((row) => (
                <tr
                  key={row.id}
                  onClick={(event) => {
                    const target = event.target as HTMLElement;
                    if (
                      !target.closest(
                        "a, button, input, select, textarea, summary",
                      )
                    ) {
                      onRowClick?.(row);
                    }
                  }}
                  tabIndex={onRowClick ? 0 : undefined}
                  onKeyDown={(event) => {
                    if (
                      onRowClick &&
                      event.target === event.currentTarget &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      onRowClick(row);
                    }
                  }}
                >
                  {columns.map((column) => (
                    <td key={column.header}>
                      {column.render
                        ? column.render(row)
                        : (row[column.accessor as keyof T] as ReactNode)}
                    </td>
                  ))}
                  {actions && (
                    <td onClick={(event) => event.stopPropagation()}>
                      <div className="model-table-actions">{actions(row)}</div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
