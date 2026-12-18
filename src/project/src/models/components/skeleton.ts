import type { HTMLAttributes } from 'react';

export type _SkeletonVariant = 'rect' | 'circle' | 'text';

export interface _SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: _SkeletonVariant;
    animated?: boolean;
}

export interface _SkeletonTableProps {
    rows?: number;
    columns?: number;
    columnWidths?: (string | undefined)[];
    defaultWidth?: string;
    showHeader?: boolean;
}
