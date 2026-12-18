import type { ReactNode } from 'react';

type _EstatusContentRenderProps = {
    children: ReactNode;
    color: 1 | 2 | 3;
};

export const colorClassName: Record<_EstatusContentRenderProps['color'], string> = {
    1: 'bg-success-700 text-base-50',
    2: 'bg-warning text-base-50',
    3: 'bg-error text-base-50',
};

export const EstatusContentRender = ({ children, color }: _EstatusContentRenderProps) => (
    <div
        className={`min-w-40 rounded-sm px-4 py-2 text-center text-sm shadow-sm ${colorClassName[color]}`}>
        {children}
    </div>
);
