import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

import { actions } from 'store/slices';

export const useToasts = () => {
    const dispatch = useDispatch();

    const toastError = useCallback(
        (errors: Array<{ message?: string }> | undefined, fallback: string) => {
            const message =
                (errors ?? [])
                    .map((error) => error.message)
                    .filter(Boolean)
                    .join('. ') || fallback;

            dispatch(actions.general.setToast({ id: Date.now(), message, type: 'error' }));
        },
        [dispatch],
    );

    const toastSuccess = useCallback(
        (message: string) => {
            dispatch(actions.general.setToast({ id: Date.now(), message, type: 'success' }));
        },
        [dispatch],
    );

    const toastInfo = useCallback(
        (message: string) => {
            dispatch(actions.general.setToast({ id: Date.now(), message, type: 'info' }));
        },
        [dispatch],
    );

    return { toastError, toastInfo, toastSuccess };
};
