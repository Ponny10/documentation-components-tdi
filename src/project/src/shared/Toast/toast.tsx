import { useEffect, useEffectEvent } from 'react';

import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import { taypeStyles } from './typeStyles';
import type { _Toast } from 'models/components/toast';

export const Toast = (props: _Toast) => {
    const {
        id,
        className = '',
        description,
        duration = 5000,
        icon,
        loading = false,
        message,
        onClose,
        persistent = false,
        styles,
        title,
        type = 'info',
    } = props;

    const close = useEffectEvent(() => onClose?.());
    const autoClose =
        Boolean(onClose) && !persistent && !loading && Number.isFinite(duration) && duration > 0;
    useEffect(() => {
        if (!autoClose) return;
        const timer = setTimeout(() => close(), duration);
        return () => clearTimeout(timer);
    }, [id, duration, autoClose]);

    if (type === 'custom') {
        return (
            <div
                role="status"
                aria-atomic="true"
                className={`relative min-w-80 max-w-96 p-4 pr-10 z-999 rounded-xl border border-base-100 bg-white shadow-xl flex items-center gap-4 animate-fade-in-up transition-all ${className}`}
                style={styles}>
                {onClose && (
                    <button
                        aria-label="Cerrar notificación"
                        title="Cerrar notificación"
                        className="absolute right-3 top-3 text-base-700 hover:text-base-400"
                        onClick={onClose}
                        type="button">
                        <span aria-hidden="true">X</span>
                    </button>
                )}
                <div className="w-12 h-12 rounded-full bg-base-50 text-base-700 flex items-center justify-center shrink-0">
                    {icon === 'printer' ? <Svg name="printer" size={28} fill="#7c3f51" /> : null}
                </div>
                <div className="flex-1 min-w-0">
                    <Text
                        text={title ?? message}
                        custom
                        className="font-bold text-base-700 leading-tight"
                    />
                    {description && (
                        <Text
                            text={description}
                            custom
                            className="text-sm text-base-700 mt-1 leading-snug"
                        />
                    )}
                    <Text
                        text="Puedes seguir usando el sistema"
                        custom
                        className="text-xs text-gray-500 mt-1"
                    />
                </div>
                {loading && (
                    <div
                        aria-hidden="true"
                        className="w-5 h-5 border-2 border-base-100 border-t-base-700 rounded-full animate-spin motion-reduce:animate-none shrink-0"
                    />
                )}
            </div>
        );
    }

    return (
        <div
            role={type === 'error' ? 'alert' : 'status'}
            aria-atomic="true"
            style={styles}
            className={`w-full p-4 z-999 rounded shadow-md flex items-center gap-2 animate-fade-in-up transition-all ${taypeStyles[type]} ${className}`}>
            <div className="flex-1">{message}</div>
            {onClose && (
                <button
                    aria-label="Cerrar notificación"
                    title="Cerrar notificación"
                    type="button"
                    onClick={onClose}
                    className="text-inherit hover:text-opacity-70">
                    <span aria-hidden="true" className="w-5 h-5">
                        X
                    </span>
                </button>
            )}
        </div>
    );
};
