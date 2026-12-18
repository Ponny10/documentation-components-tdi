// components/SonnerToastAdapter/ToastCard.tsx
import { useEffect, useState } from 'react';
import { toast as sonnerToast } from 'sonner';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';

import type { _typeSvg } from 'models/components/svg';

type ToastType = 'success' | 'error' | 'warning' | 'info' | 'message';

type ToastCardProps = {
    sonnerId: string | number;
    message: string;
    title?: string;
    type: ToastType;
    duration: number; // en ms, o Infinity para que no se autocierre
    icon?: _typeSvg;
    actionLabel?: string;
    onActionClick?: () => void;
    onClose: () => void;
};

type ToastTypeConfig = {
    icon: _typeSvg;
    container: string;
    iconColor: string;
    iconBg: string;
    barTrack: string;
    barFill: string;
};

const toastConfig: Record<ToastType, ToastTypeConfig> = {
    success: {
        icon: 'check2_all',
        container: 'bg-green-100 text-green-900 border-green-300',
        iconColor: 'text-green-600',
        iconBg: 'bg-green-200',
        barTrack: 'bg-green-200',
        barFill: 'bg-green-500',
    },
    error: {
        icon: 'x',
        container: 'bg-red-100 text-red-900 border-red-300',
        iconColor: 'text-red-600',
        iconBg: 'bg-red-200',
        barTrack: 'bg-red-200',
        barFill: 'bg-red-500',
    },
    warning: {
        icon: 'warning',
        container: 'bg-yellow-100 text-yellow-900 border-yellow-300',
        iconColor: 'text-yellow-600',
        iconBg: 'bg-yellow-200',
        barTrack: 'bg-yellow-200',
        barFill: 'bg-yellow-500',
    },
    info: {
        icon: 'chat_dots',
        container: 'bg-blue-100 text-blue-900 border-blue-300',
        iconColor: 'text-blue-600',
        iconBg: 'bg-blue-200',
        barTrack: 'bg-blue-200',
        barFill: 'bg-blue-500',
    },
    message: {
        icon: 'bell',
        container: 'bg-gray-100 text-gray-900 border-gray-300',
        iconColor: 'text-gray-600',
        iconBg: 'bg-gray-200',
        barTrack: 'bg-gray-200',
        barFill: 'bg-gray-500',
    },
};

const ToastCard = ({
    sonnerId,
    message,
    title,
    type,
    duration,
    icon,
    actionLabel,
    onActionClick,
    onClose,
}: ToastCardProps) => {
    const config = toastConfig[type];
    const isPersistent = duration === Infinity;
    const totalSeconds = isPersistent ? 0 : Math.max(1, Math.round(duration / 1000));
    const [remaining, setRemaining] = useState(totalSeconds);

    useEffect(() => {
        if (isPersistent) return;

        if (remaining <= 0) {
            const closeTimer = setTimeout(() => {
                sonnerToast.dismiss(sonnerId);
                onClose();
            }, 1000);
            return () => clearTimeout(closeTimer);
        }

        const timer = setTimeout(() => setRemaining((prev) => prev - 1), 1000);
        return () => clearTimeout(timer);
    }, [remaining, sonnerId, onClose, isPersistent]);

    const progress = isPersistent ? 100 : (remaining / totalSeconds) * 100;

    return (
        <div className={`w-95 overflow-hidden rounded-xl border shadow-lg ${config.container}`}>
            <div className="flex items-center gap-3 px-4 py-3">
                <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${config.iconBg}`}>
                    <Svg className={`h-4 w-4 ${config.iconColor}`} name={icon ?? config.icon} />
                </div>

                <div className="min-w-0 flex-1">
                    {title && <Text text={title} custom className="text-sm font-semibold" />}
                    {onActionClick ? (
                        <button
                            type="button"
                            className="block text-left text-sm underline"
                            aria-label={actionLabel ?? message}
                            onClick={onActionClick}>
                            {message}
                        </button>
                    ) : (
                        <span className="text-sm">{message}</span>
                    )}
                </div>

                <button
                    aria-label="Cerrar"
                    className="shrink-0 text-gray-400 hover:text-gray-600"
                    onClick={() => {
                        sonnerToast.dismiss(sonnerId);
                        onClose();
                    }}
                    type="button">
                    <Svg className="h-4 w-4" name="x" />
                </button>
            </div>

            {!isPersistent && (
                <div className="relative px-4 py-2 text-xs">
                    <div className={`absolute bottom-0 left-0 h-1 w-full ${config.barTrack}`}>
                        <div
                            className={`h-full transition-[width] duration-1000 ease-linear ${config.barFill}`}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default ToastCard;
