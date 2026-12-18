import { useCallback, useEffect, useRef } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { authActions } from 'store/slices/auth';
import { generalActions } from 'store/slices/general';
import type { RootState } from 'store/index';

export const useInactivity = () => {
    const dispatch = useDispatch();
    const logoutTimeoutRef = useRef<number | null>(null);
    const warningTimeoutRef = useRef<number | null>(null);

    const { minutesOfInactivity, isAuthenticated, events } = useSelector(
        (state: RootState) => state.auth.log,
    );

    const _minutesOfInactivity = minutesOfInactivity * 60 * 1000;
    const _minutesWarningOfInactivity = _minutesOfInactivity ? _minutesOfInactivity - 60 * 1000 : 0;

    const clearTimers = () => {
        if (logoutTimeoutRef.current) {
            window.clearTimeout(logoutTimeoutRef.current);
        }
        if (warningTimeoutRef.current) {
            window.clearTimeout(warningTimeoutRef.current);
        }
    };

    const resetTimer = useCallback(() => {
        if (!minutesOfInactivity) return;

        clearTimers();

        if (_minutesWarningOfInactivity > 0) {
            warningTimeoutRef.current = window.setTimeout(() => {
                dispatch(generalActions.setShowModalLogout(true));
                dispatch(authActions.log.showInactivityWarning());
            }, _minutesWarningOfInactivity);
        }

        logoutTimeoutRef.current = window.setTimeout(() => {
            dispatch(generalActions.setShowModalLogout(false));
            dispatch(authActions.log.signOut());
        }, _minutesOfInactivity);
    }, [dispatch, _minutesOfInactivity, _minutesWarningOfInactivity]);

    useEffect(() => {
        if (!isAuthenticated || !minutesOfInactivity) return;

        events.forEach((event) => window.addEventListener(event, resetTimer));

        if (events.length > 0) {
            resetTimer();
        }

        return () => {
            events.forEach((event) => window.removeEventListener(event, resetTimer));
        };
    }, [isAuthenticated, minutesOfInactivity, events]);

    useEffect(() => {
        if (!isAuthenticated) {
            clearTimers();
        }
    }, [isAuthenticated]);
};
