import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { actions } from 'store/slices';

export const useNotificaciones = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(actions.notificacion.conectar());
    }, [dispatch]);
};
