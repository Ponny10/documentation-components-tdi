import { Skeleton } from 'components/Skeleton';

const SKELETON_ROWS = 6;

const BolsasSkeleton = () => (
    <>
        <div className="w-full flex items-center gap-2 shrink-0">
            <Skeleton className="h-5 w-5 shrink-0" />
            <Skeleton className="h-4 w-48" />
        </div>
        <div className="flex-1 min-h-0 overflow-auto" aria-busy="true">
            {Array.from({ length: SKELETON_ROWS }).map((_, i) => (
                <div key={i} className="flex items-center py-2 px-1">
                    <Skeleton className="mr-4 h-5 w-5 shrink-0" />
                    <Skeleton className="h-[52px] flex-1 rounded-md" />
                </div>
            ))}
        </div>
    </>
);

export default BolsasSkeleton;
