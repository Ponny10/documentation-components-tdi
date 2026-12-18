import React, { useState } from 'react';

import Button from 'components/Button';
import Checkbox from 'components/CheckBox';
import { Divider } from 'components/Divider';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _ColumnManagerProps } from 'models/components/table';

export default function ColumnManager<T>({
    columns,
    columnOrder,
    onReorder,
    onToggleColumn,
    onSaveColumns,
}: _ColumnManagerProps<T>) {
    const [showManager, setShowManager] = useState(false);
    const [draggedCol, setDraggedCol] = useState<number | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [draft, setDraft] = useState({ source: columns, columns });
    const localColumns = draft.source === columns ? draft.columns : columns;

    // Las columnas del padre reemplazan el borrador antes de renderizar los controles.
    if (draft.source !== columns) {
        setDraft({ source: columns, columns });
    }

    const toggleManager = () => {
        if (!isDragging) setShowManager((prev) => !prev);
    };

    const closeManager = () => {
        if (!isDragging) setShowManager(false);
    };

    const handleDragStart = (index: number, e: React.DragEvent) => {
        e.dataTransfer.setData('text/plain', index.toString());
        e.dataTransfer.effectAllowed = 'move';
        setDraggedCol(index);
        setIsDragging(true);
    };

    /* const handleDragOver = (index: number, e: React.DragEvent) => {
        e.preventDefault();
        if (draggedCol === null || draggedCol === index) return;

        const newOrder = [...columnOrder];
        const [moved] = newOrder.splice(draggedCol, 1);
        newOrder.splice(index, 0, moved);

        onReorder(newOrder);
        setDraggedCol(index);
    }; */

    const handleDrop = (index: number, e: React.DragEvent) => {
        e.preventDefault();

        if (draggedCol === null || draggedCol === index) return;

        const newOrder = [...columnOrder];
        const [moved] = newOrder.splice(draggedCol, 1);
        newOrder.splice(index, 0, moved);

        onReorder(newOrder);

        setDraggedCol(null);
        setIsDragging(false);
    };

    const orderedColumns = columnOrder
        .filter((index) => localColumns[index] !== undefined)
        .map((index) => ({ column: localColumns[index], index }));

    const toggleColumn = (colIdx: number) => {
        const updateColumns = localColumns.map((col, index) =>
            index === colIdx ? { ...col, visible: col.visible === false } : col,
        );
        setDraft({ source: columns, columns: updateColumns });
        const column = updateColumns[colIdx];
        const visible = column.visible !== false;

        onToggleColumn?.(column, visible);
    };

    if (columnOrder.length === 0) return null;

    return (
        <div className="relative flex items-center">
            <Svg
                name="gear"
                className={`
                    border border-base-100 rounded-sm shadow-xs p-1.5 -mt-1 cursor-pointer transition text-base-700
                    ${showManager ? 'bg-base-200' : 'bg-white hover:bg-base-100'}
                    `}
                size={36}
                onClick={toggleManager}
            />
            {showManager && (
                <div className="fixed inset-0 bg-transparent z-40" onClick={closeManager} />
            )}

            {showManager && (
                <div className="absolute overflow-y-auto max-h-160 right-0 bottom-10 w-48 bg-white border border-base-200 shadow-lg rounded text-sm z-50">
                    <div className="fixed z-1 w-44 bg-white p-2">
                        <Text className="text-md text-base-700 font-semibold mb-1" custom>
                            Reordenar columnas
                        </Text>
                        <Divider />
                    </div>
                    <ul className="space-y-1 mb-2 mt-10 overflow-auto max-h-100">
                        {orderedColumns.map(({ column, index: colIdx }, i) => (
                            <li
                                key={column.field ?? String(column.accessor ?? colIdx)}
                                draggable
                                onDragStart={(e) => handleDragStart(i, e)}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => handleDrop(i, e)}
                                className="flex gap-1 p-1 text-base-700 border border-transparent hover:border-base-300 rounded cursor-move bg-base-50 hover:bg-base-200 transition select-none">
                                <Checkbox
                                    className="accent-base-700"
                                    name={`col-${i}`}
                                    onChange={() => toggleColumn(colIdx)}
                                    checked={column.visible !== false}
                                />
                                {column.header}
                            </li>
                        ))}
                    </ul>

                    <Button
                        className="w-full bg-base-50 text-base-700 border border-base-200 hover:bg-base-200"
                        onClick={() => {
                            onSaveColumns?.(
                                orderedColumns.map(({ column }, index) => ({
                                    ...column,
                                    orden: index + 1,
                                })),
                            );
                        }}
                        text="Guardar"
                        typeButton="custom"
                    />
                </div>
            )}
        </div>
    );
}
