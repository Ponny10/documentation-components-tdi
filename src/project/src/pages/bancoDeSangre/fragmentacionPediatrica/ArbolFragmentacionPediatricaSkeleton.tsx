// ArbolFragmentacionPediatricaSkeleton.tsx
import type { ReactNode } from 'react';
import { Skeleton } from 'components/Skeleton';

const NodeSkeleton = ({ children }: { children?: ReactNode }) => (
    <div className="flex flex-col items-start mt-2">
        <Skeleton className="h-8 w-24" />
        {children}
    </div>
);

const BranchSkeleton = ({ children }: { children: ReactNode }) => (
    <div className="relative ml-2 mt-0 flex flex-col border-l-2 border-base-200 pl-8">
        {children}
    </div>
);

const ChildSkeleton = ({ children }: { children?: ReactNode }) => (
    <div className="relative before:absolute before:-left-8 before:top-5 before:h-0.5 before:w-8 before:bg-base-200">
        <NodeSkeleton>{children}</NodeSkeleton>
    </div>
);

export const ArbolFragmentacionPediatricaSkeleton = () => (
    <div
        role="status"
        aria-busy="true"
        aria-label="Cargando fragmentación"
        className="rounded-sm p-2 pt-0">
        <NodeSkeleton>
            <BranchSkeleton>
                <ChildSkeleton />
                <ChildSkeleton>
                    <BranchSkeleton>
                        <ChildSkeleton />
                        <ChildSkeleton />
                    </BranchSkeleton>
                </ChildSkeleton>
                <ChildSkeleton />
            </BranchSkeleton>
        </NodeSkeleton>
    </div>
);
