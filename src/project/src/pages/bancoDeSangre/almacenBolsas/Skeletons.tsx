import { Skeleton } from 'components/Skeleton';

const ResumenSkeletonSection = ({ rows = 5 }: { rows?: number }) => (
    <section className="flex min-h-0 min-w-0 flex-col rounded border border-base-200 p-2">
        <Skeleton className="mb-3 h-4 w-40" />
        <div className="flex flex-col gap-3">
            {Array.from({ length: rows }).map((_, index) => (
                <div key={index}>
                    <div className="flex items-center justify-between gap-2">
                        <Skeleton className="h-3.5 w-24" />
                        <Skeleton className="h-3.5 w-8" />
                    </div>
                    <Skeleton className="mt-1.5 h-1.5 w-full" />
                </div>
            ))}
        </div>
    </section>
);

export const ResumenSkeleton = () => (
    <div
        role="status"
        aria-busy="true"
        aria-label="Cargando el resumen del almacén"
        className="grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3 overflow-hidden">
        <ResumenSkeletonSection />
        <ResumenSkeletonSection />
    </div>
);
