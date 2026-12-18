import { useState, type SetStateAction } from 'react';
import type { _Column } from 'models/components/table';

export const useColumnManager = <T>(
    columns: _Column<T>[] = [],
    onReorder?: (newOrder: number[]) => void,
) => {
    const keys = columns.map(
        (column, index) => column.field ?? String(column.accessor ?? column.header ?? index),
    );
    const [state, setState] = useState(() => ({
        keys,
        order: columns.map((_, index) => index),
        dragged: null as number | null,
    }));
    if (keys.length !== state.keys.length || keys.some((key, index) => key !== state.keys[index])) {
        const previousKeys = state.order.map((index) => state.keys[index]);
        const order = previousKeys.flatMap((key) => {
            const index = keys.indexOf(key);
            return index < 0 ? [] : [index];
        });
        keys.forEach((_, index) => {
            if (!order.includes(index)) order.push(index);
        });
        setState({ keys, order, dragged: null });
    }
    const columnOrder = state.order;
    const setColumnOrder = (next: SetStateAction<number[]>) => {
        setState((previous) => ({
            ...previous,
            order: typeof next === 'function' ? next(previous.order) : next,
        }));
    };
    const handleManagerDragStart = (index: number) => {
        if (columnOrder[index] === undefined) return;
        setState((previous) => ({ ...previous, dragged: index }));
    };
    const handleManagerDragOver = (index: number, event: React.DragEvent) => {
        event.preventDefault();
        if (state.dragged === null || state.dragged === index || columnOrder[index] === undefined)
            return;
        const order = [...columnOrder];
        const [moved] = order.splice(state.dragged, 1);
        order.splice(index, 0, moved);
        setState((previous) => ({ ...previous, order, dragged: index }));
    };
    const handleDrop = () => {
        setState((previous) => ({ ...previous, dragged: null }));
        onReorder?.(columnOrder);
    };
    return {
        columnOrder,
        setColumnOrder,
        handleManagerDragStart,
        handleManagerDragOver,
        handleDrop,
    };
};
