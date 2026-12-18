import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';
import { Toast } from './toast';
import type { _ToastsProps } from 'models/components/toast';

export const Toasts = ({ toasts }: _ToastsProps) => {
    const dispatch = useDispatch();

    if (toasts.length === 0) return null;

    const topToasts = toasts.filter((toast) => toast.placement !== 'bottom-right');
    const bottomRightToasts = toasts.filter((toast) => toast.placement === 'bottom-right');

    return (
        <>
            <div className="flex flex-col gap-3 fixed z-999 w-full top-0 left-0">
                {topToasts.map((toast) => (
                    <Toast
                        {...toast}
                        key={toast.id}
                        onClose={() => dispatch(actions.general.removeToast(toast.id))}
                    />
                ))}
            </div>
            <div className="flex flex-col gap-3 fixed z-999 bottom-6 right-6">
                {bottomRightToasts.map((toast) => (
                    <Toast
                        {...toast}
                        key={toast.id}
                        onClose={() => dispatch(actions.general.removeToast(toast.id))}
                    />
                ))}
            </div>
        </>
    );
};

export { Toast } from './toast';
