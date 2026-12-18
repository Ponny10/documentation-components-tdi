import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';

export type _Column<T> = Partial<_OrderColumns> & {
    accessor?: keyof T | string;
    header: string;
    renderHeader?: React.ReactNode;
    render?: (row: T) => React.ReactNode;
    sortValue?: (row: T) => unknown;
    sortable?: boolean;
    visible?: boolean;
    width?: string;
    cellStyle?: (row: T) => React.CSSProperties | undefined;
};

export interface _ColumnManagerProps<T> {
    columnOrder: number[];
    columns: _Column<T>[];
    onReorder: (newOrder: number[]) => void;
    onToggleColumn?: (column: _Column<T>, visible: boolean) => void;
    onSaveColumns?: (columns: _Column<T>[]) => void;
}

export interface _TableProps<T> {
    className?: string;
    columns: _Column<T>[];
    customOrder?: number[];
    data: T[] | null;
    /** Stable unique key for records without a string/number id. */
    getRowKey?: (row: T) => React.Key;
    handleDrop?: () => void;
    handleManagerDragOver?: (index: number, e: React.DragEvent) => void;
    handleManagerDragStart?: (index: number) => void;
    onAddRow?: () => void;
    scrollContainerRef?: React.Ref<HTMLDivElement>;
    maxHeight?: string;
    loading?: boolean;
    styles?: React.CSSProperties;
    uppercase?: boolean;
    defaultWidth?: string | number;
    headerClassName?: string;
}

export interface _SortState<T> {
    key: keyof T | string | null;
    direction: 'asc' | 'desc' | 'normal';
}
