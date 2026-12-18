import { isValidElement, useState, useMemo } from 'react';

import { Loading } from 'components/Loading';
import type { _Column, _SortState, _TableProps } from 'models/components/table';
import Button from 'components/Button';

const renderValue = (value: unknown) =>
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'bigint' ||
    isValidElement(value)
        ? value
        : null;

export function Table<T extends object>({
    data,
    getRowKey,
    className = '',
    styles,
    columns,
    customOrder = [],
    defaultWidth = '60px',
    handleManagerDragStart,
    handleManagerDragOver,
    handleDrop,
    loading = false,
    uppercase = false,
    onAddRow,
    scrollContainerRef,
    maxHeight,
    headerClassName,
}: _TableProps<T>) {
    const [sortState, setSortState] = useState<_SortState<T>>({
        key: null,
        direction: 'normal',
    });

    const rowIndices = useMemo(() => new Map(data?.map((row, index) => [row, index])), [data]);

    const sortedData = useMemo(() => {
        if (data) {
            if (!sortState.key || sortState.direction === 'normal' || data.length === 0)
                return data;

            const sortColumn = columns.find((col) => col.accessor === sortState.key);
            if (!sortColumn || sortColumn.sortable === false) return data;

            const dataToSort = [...data];
            dataToSort.sort((a, b) => {
                const valA = sortColumn.sortValue
                    ? sortColumn.sortValue(a)
                    : a[sortState.key as keyof T];
                const valB = sortColumn.sortValue
                    ? sortColumn.sortValue(b)
                    : b[sortState.key as keyof T];
                if (valA === undefined || valA === null)
                    return valB === undefined || valB === null ? 0 : 1;
                if (valB === undefined || valB === null) return -1;
                if (typeof valA === 'string' && typeof valB === 'string')
                    return valA.localeCompare(valB) * (sortState.direction === 'desc' ? -1 : 1);
                if (typeof valA === 'number' && typeof valB === 'number')
                    return (valA - valB) * (sortState.direction === 'desc' ? -1 : 1);
                return 0;
            });

            return dataToSort;
        }
    }, [data, columns, sortState]);

    const isEmpty = !data || data.length === 0;

    const handleHeaderClick = (column: _Column<T>) => {
        if (!column.accessor || column.sortable === false) return;
        let newDirection: 'asc' | 'desc' | 'normal';
        if (sortState.key === column.accessor) {
            if (sortState.direction === 'normal') newDirection = 'asc';
            else if (sortState.direction === 'asc') newDirection = 'desc';
            else newDirection = 'normal';
        } else newDirection = 'asc';
        setSortState({ key: column.accessor, direction: newDirection });
    };

    const renderSortIcon = (column: _Column<T>) => {
        if (!column.accessor || column.sortable === false) return null;
        if (sortState.key === column.accessor) {
            if (sortState.direction === 'asc')
                return (
                    <span aria-hidden="true" className="ml-2">
                        &#9650;
                    </span>
                );
            if (sortState.direction === 'desc')
                return (
                    <span aria-hidden="true" className="ml-2">
                        &#9660;
                    </span>
                );
        }
        return null;
    };

    const reorderedColumns =
        customOrder.length > 0
            ? customOrder
                  .map((i) => columns[i])
                  .filter((col) => col !== undefined && col.visible !== false)
            : columns.filter((col) => col.visible !== false);

    return (
        <div className={`flex flex-col w-full h-full min-h-0 ${className}`} style={styles}>
            {loading && (
                <div className="flex items-center justify-center h-full py-6">
                    <Loading size={40} className="text-base-600" />
                </div>
            )}
            {!loading && isEmpty && !onAddRow && (
                <p role="status" className="text-base-700 text-center py-4">
                    No hay datos disponibles.
                </p>
            )}
            <div
                ref={scrollContainerRef}
                className="relative flex-1 min-h-0 overflow-auto shadow w-full"
                style={{
                    maxHeight,
                    display: loading || (isEmpty && !onAddRow) ? 'none' : undefined,
                }}>
                <table
                    aria-busy={loading}
                    className="table-auto w-full text-xs text-left text-base-700">
                    <thead
                        className={`text-xs text-base-700 bg-base-200 sticky top-0 z-1 ${uppercase ? 'uppercase' : ''}`}>
                        <tr>
                            {reorderedColumns.map((column) => (
                                <th
                                    key={
                                        column.field ??
                                        (column.accessor !== undefined
                                            ? String(column.accessor)
                                            : columns.indexOf(column))
                                    }
                                    scope="col"
                                    aria-sort={
                                        column.accessor && column.sortable !== false
                                            ? sortState.key === column.accessor &&
                                              sortState.direction !== 'normal'
                                                ? sortState.direction === 'asc'
                                                    ? 'ascending'
                                                    : 'descending'
                                                : 'none'
                                            : undefined
                                    }
                                    draggable={Boolean(handleManagerDragStart)}
                                    onDragStart={() =>
                                        handleManagerDragStart?.(
                                            customOrder.length
                                                ? customOrder.indexOf(columns.indexOf(column))
                                                : columns.indexOf(column),
                                        )
                                    }
                                    onDragOver={(e) =>
                                        handleManagerDragOver?.(
                                            customOrder.length
                                                ? customOrder.indexOf(columns.indexOf(column))
                                                : columns.indexOf(column),
                                            e,
                                        )
                                    }
                                    onDrop={handleDrop}
                                    className={`p-3 w-auto ${headerClassName ?? 'text-base-700'} whitespace-nowrap border-r border-base-200 last:border-r-0 ${
                                        column.accessor && column.sortable !== false
                                            ? 'cursor-pointer hover:bg-base-200 transition-colors duration-200'
                                            : ''
                                    }`}
                                    style={{
                                        width:
                                            column.width && column.width.trim() !== ''
                                                ? column.width
                                                : defaultWidth,
                                    }}>
                                    <div className="flex items-center font-medium select-none truncate">
                                        {column.accessor && column.sortable !== false ? (
                                            <button
                                                type="button"
                                                className="flex items-center text-left cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-primary"
                                                onClick={() => handleHeaderClick(column)}>
                                                {column.renderHeader ?? column.header}
                                                {renderSortIcon(column)}
                                            </button>
                                        ) : (
                                            (column.renderHeader ?? column.header)
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {sortedData &&
                            sortedData.map((row) => (
                                <tr
                                    key={
                                        getRowKey?.(row) ??
                                        ('id' in row &&
                                        (typeof row.id === 'string' || typeof row.id === 'number')
                                            ? row.id
                                            : rowIndices.get(row))
                                    }
                                    className="w-auto border-b border-base-200 even:bg-base-50 hover:bg-base-50 transition-colors duration-150">
                                    {reorderedColumns.map((column) => (
                                        <td
                                            key={columns.indexOf(column)}
                                            className="p-3 whitespace-nowrap overflow-hidden text-ellipsis text-base-700 border-r border-base-200 last:border-r-0"
                                            style={{
                                                width:
                                                    column.width && column.width.trim() !== ''
                                                        ? column.width
                                                        : defaultWidth,
                                                ...column.cellStyle?.(row),
                                            }}>
                                            {column.render
                                                ? column.render(row)
                                                : column.accessor
                                                  ? renderValue(row[column.accessor as keyof T])
                                                  : null}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
            {onAddRow && !loading && (
                <div className="shrink-0 p-2 border-t border-base-200">
                    <Button text="+ Agregar fila" onClick={onAddRow} />
                </div>
            )}
        </div>
    );
}
