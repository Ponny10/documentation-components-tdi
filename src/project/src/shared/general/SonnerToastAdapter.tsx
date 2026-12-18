// components/SonnerToastAdapter/index.tsx
import { useEffect, useRef } from 'react';
import { toast as sonnerToast, Toaster } from 'sonner';

import type { _Toast, _ToastPlacement, _ToastsProps } from 'models/components/toast';
import ToastCard from './ToastCard';

type SonnerMethod = 'success' | 'error' | 'warning' | 'info' | 'message';
type _SonnerPosition =
    'top-center' | 'top-left' | 'top-right' | 'bottom-right' | 'bottom-left' | 'bottom-center';

const mapTypeToSonnerMethod = (type: _Toast['type']): SonnerMethod => {
    switch (type) {
        case 'success':
            return 'success';
        case 'error':
            return 'error';
        case 'warning':
            return 'warning';
        case 'info':
            return 'info';
        default:
            return 'message';
    }
};

const DEFAULT_DURATION_BY_TYPE: Record<SonnerMethod, number> = {
    success: 2000,
    error: 6000,
    warning: 5000,
    info: 5000,
    message: 5000,
};

const getDefaultDuration = (method: SonnerMethod) => DEFAULT_DURATION_BY_TYPE[method];

const mapPlacementToPosition = (placement?: _ToastPlacement): _SonnerPosition => {
    switch (placement) {
        case 'bottom-right':
            return 'bottom-right';
        case 'top-center':
            return 'top-center';
        case 'top':
            return 'top-center';
        default:
            return 'bottom-right';
    }
};

const serialize = (toast: _Toast) =>
    [
        toast.message,
        toast.type,
        toast.placement ?? '',
        toast.persistent ?? false,
        JSON.stringify(toast.linkAction ?? null),
    ].join('|');

const SonnerToastAdapter = ({
    toasts,
    onDismiss,
    onLinkAction,
}: _ToastsProps & {
    onDismiss: (id: _Toast['id']) => void;
    onLinkAction: (action: NonNullable<_Toast['linkAction']>) => void;
}) => {
    const renderedToasts = useRef<Map<_Toast['id'], string>>(new Map());

    useEffect(() => {
        const currentIds = new Set(toasts.map((toast) => toast.id));

        toasts.forEach((toast) => {
            const signature = serialize(toast);

            if (renderedToasts.current.get(toast.id) === signature) return;

            const method = mapTypeToSonnerMethod(toast.type);
            const position = mapPlacementToPosition(toast.placement);
            const duration = toast.persistent
                ? Infinity
                : (toast.duration ?? getDefaultDuration(method));
            const { linkAction } = toast;

            sonnerToast.custom(
                (sonnerId) => (
                    <ToastCard
                        duration={duration}
                        message={toast.message}
                        actionLabel={linkAction?.label}
                        onActionClick={
                            linkAction
                                ? () => {
                                      onLinkAction(linkAction);
                                      sonnerToast.dismiss(sonnerId);
                                      onDismiss(toast.id);
                                  }
                                : undefined
                        }
                        title={toast.title}
                        onClose={() => onDismiss(toast.id)}
                        sonnerId={sonnerId}
                        type={method}
                        icon={toast.icon}
                    />
                ),
                {
                    id: toast.id,
                    position,
                    duration: Infinity,
                },
            );

            renderedToasts.current.set(toast.id, signature);
        });

        renderedToasts.current.forEach((_, id) => {
            if (!currentIds.has(id)) {
                sonnerToast.dismiss(id);
                renderedToasts.current.delete(id);
            }
        });
    }, [toasts, onDismiss, onLinkAction]);

    return <Toaster expand />;
};

export default SonnerToastAdapter;
