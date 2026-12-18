import { Skeleton } from './Skeleton';
import type { _SkeletonTableProps } from '../../models/components/skeleton';

const normalizeCount = (value: number) =>
    Number.isFinite(value) ? Math.max(0, Math.trunc(value)) : 0;

export const SkeletonTable = ({
    rows = 5,
    columns = 4,
    columnWidths,
    defaultWidth = '60px',
    showHeader = true,
}: _SkeletonTableProps) => {
    const totalColumns = columnWidths?.length ? columnWidths.length : normalizeCount(columns);
    const cols = Array.from({ length: totalColumns });

    const getColumnWidth = (index: number) => columnWidths?.[index]?.trim() || defaultWidth;

    const renderRow = (key: string, header = false) => (
        <tr key={key} className={header ? '' : 'border-t border-gray-100'}>
            {cols.map((_, index) => (
                <td
                    key={index}
                    className="p-3 whitespace-nowrap"
                    style={{
                        width: getColumnWidth(index),
                        minWidth: getColumnWidth(index),
                    }}>
                    <Skeleton variant="text" className={header ? 'h-3.5 w-3/5' : 'h-3 w-5/6'} />
                </td>
            ))}
        </tr>
    );

    return (
        <>
            <span role="status" className="sr-only">
                Cargando...
            </span>
            <table
                aria-hidden="true"
                className="table-fixed w-max min-w-full text-xs border-collapse">
                {showHeader && <thead>{renderRow('header', true)}</thead>}

                <tbody>
                    {Array.from({ length: normalizeCount(rows) }).map((_, index) =>
                        renderRow(`row-${index}`),
                    )}
                </tbody>
            </table>
        </>
    );
};
