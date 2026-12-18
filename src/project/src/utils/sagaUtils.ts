import type { PayloadAction } from '@reduxjs/toolkit';
import type { Action } from 'redux-saga';
import { call, put } from 'redux-saga/effects';
import { actions } from 'store/slices';

type _ApiCallOptions = {
    errorMessage?: string;
    errorType?: 'error' | 'warning' | 'success' | 'info';
};

export function* apiCall<T>(
    requestFn: (...args: any[]) => Promise<_ResponseApi<T>>,
    ...args: any[]
): Generator<any, _ApiSuccess<T> | null, any> {
    const maybeOptions = args[args.length - 1] as _ApiCallOptions | undefined;
    const hasOptions =
        maybeOptions &&
        typeof maybeOptions === 'object' &&
        ('errorMessage' in maybeOptions || 'errorType' in maybeOptions);
    const requestArgs = hasOptions ? args.slice(0, -1) : args;
    const options = hasOptions ? maybeOptions : undefined;
    try {
        const response: _ResponseApi<T> = yield call(requestFn, ...requestArgs);

        if (!response.success) {
            const errorMessage =
                options?.errorMessage ||
                response.errors?.[0]?.message ||
                'Error desconocido. Intente de nuevo.';
            yield put(
                actions.general.setToast({
                    id: crypto.randomUUID(),
                    message: errorMessage,
                    type: options?.errorType ?? 'error',
                }),
            );
            return null;
        }

        return response;
    } catch (error) {
        console.error('Saga error:', error);
        yield put(
            actions.general.setToast({
                id: crypto.randomUUID(),
                message: options?.errorMessage || 'Error inesperado. Intente de nuevo.',
                type: options?.errorType ?? 'error',
            }),
        );
        return null;
    }
}

export const withLoading = <A extends Action>(
    setLoading: (value: boolean) => Action,
    worker: (action: A) => Generator<any, any, any>,
) =>
    function* (action: A) {
        yield put(setLoading(true));
        try {
            yield* worker(action);
        } finally {
            yield put(setLoading(false));
        }
    };

export const withLoadingByPayload = <P>(
    setLoading: (payload: P, value: boolean) => Action,
    worker: (action: PayloadAction<P>) => Generator<any, any, any>,
) =>
    function* (action: PayloadAction<P>) {
        yield put(setLoading(action.payload, true));
        try {
            yield* worker(action);
        } finally {
            yield put(setLoading(action.payload, false));
        }
    };
