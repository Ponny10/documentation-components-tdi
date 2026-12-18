// src/shared/bancoDeSangre/TablaAlicuotasSkeleton.tsx
import { Skeleton } from 'components/Skeleton';

type _TablaAlicuotasSkeletonProps = {
    rows?: number;
};

export default function TablaAlicuotasSkeleton({ rows = 3 }: _TablaAlicuotasSkeletonProps) {
    return (
        <div
            role="status"
            aria-busy="true"
            aria-label="Cargando alícuotas"
            className="flex flex-col gap-2 h-full">
            <div className="overflow-auto">
                <table className="table-fixed w-full text-xs border-collapse">
                    <thead>
                        <tr>
                            <th className="p-3 text-left">
                                <Skeleton className="h-3.5 w-16" />
                            </th>
                            <th className="p-3 text-left">
                                <Skeleton className="h-3.5 w-16" />
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: rows }).map((_, index) => (
                            <tr key={index} className="border-t border-gray-100">
                                <td className="p-3">
                                    <Skeleton className="h-3 w-12" />
                                </td>
                                <td className="p-3">
                                    <Skeleton className="h-9 w-full" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="flex items-center justify-end gap-2">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-9 w-[90px]" />
            </div>
        </div>
    );
}
