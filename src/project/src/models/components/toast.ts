import type { _typeSvg } from './svg';

export type _ToastType = 'success' | 'error' | 'info' | 'warning' | 'custom';
export type _ToastPlacement = 'top' | 'bottom-right' | 'top-center';

export interface _Toast {
    className?: string;
    description?: string;
    duration?: number;
    icon?: _typeSvg;
    id: number | string;
    linkAction?: { label: string; path: string; value: string };
    loading?: boolean;
    message: string;
    onClose?: () => void;
    persistent?: boolean;
    placement?: _ToastPlacement;
    styles?: React.CSSProperties;
    title?: string;
    type?: _ToastType;
}

export type _ToastsProps = {
    toasts: _Toast[];
};
