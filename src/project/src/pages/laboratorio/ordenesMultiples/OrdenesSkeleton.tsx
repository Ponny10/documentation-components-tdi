import { Skeleton } from 'components/Skeleton';

const SKELETON_ROWS = 8;

const OrdenesSkeleton = ({ showCheckbox }: { showCheckbox: boolean }) => (
    <div aria-busy="true">
        {Array.from({ length: SKELETON_ROWS }).map((_, i) => (
            <div key={i} className="flex items-center py-2 px-1">
                {showCheckbox && <Skeleton className="mr-2 h-5 w-5 shrink-0" />}
                <Skeleton className="h-[60px] flex-1 rounded-md" />
            </div>
        ))}
    </div>
);

export default OrdenesSkeleton;
