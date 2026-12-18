import { useEffect, useRef, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { actions } from 'store/slices';
import { formatDateTime } from 'src/utils/formatDates';
import Button from 'components/Button';
import { Loading } from 'components/Loading';
import { Svg } from 'components/Svg';
import { Text } from 'components/Text';
import type { _NotificacionLog } from 'models/general/notificacion';
import type { RootState } from 'store/index';

const NotificacionesContainer = () => {
    const [openMenuNotificaciones, setOpenMenuNotificaciones] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const dispatch = useDispatch();

    const { notificaciones, noLeidas } = useSelector((state: RootState) => state.notificacion);
    const { loading } = useSelector((state: RootState) => state.general);

    const isLoading = loading.count > 0;

    useEffect(() => {
        dispatch(actions.notificacion.getNotificaciones());
    }, [dispatch]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenuNotificaciones(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMarcarTodasLeidas = () => {
        dispatch(actions.notificacion.solicitarLeerTodas());
    };

    return (
        <div ref={menuRef} className="relative z-10">
            <div
                className="relative hover:cursor-pointer"
                onClick={() => setOpenMenuNotificaciones(!openMenuNotificaciones)}>
                <Svg
                    name="bell"
                    onClick={() => setOpenMenuNotificaciones(!openMenuNotificaciones)}
                    size={24}
                    className="text-base-700 mt-1.5 hover:text-base-500 cursor-pointer"
                />
                {noLeidas > 0 && (
                    <Text
                        className="absolute top-0.5 left-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-medium text-base-50"
                        custom
                        text={noLeidas > 9 ? '9+' : String(noLeidas)}
                    />
                )}
            </div>

            {openMenuNotificaciones && (
                <div className="absolute right-0 mt-2 w-96 max-h-112 flex flex-col bg-white shadow-lg border border-base-200">
                    <div className="flex items-center justify-between p-2 border-b border-base-200">
                        <Text
                            text="Notificaciones"
                            className="text-base-700 text-sm font-semibold"
                            custom
                        />
                        {noLeidas > 0 && (
                            <Button
                                onClick={handleMarcarTodasLeidas}
                                typeButton="outline"
                                className="text-base-500 hover:text-base-700">
                                <Text className="text-sm" text="Marcar todas como leídas" custom />
                            </Button>
                        )}
                    </div>

                    <div className="overflow-y-auto flex-1">
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center gap-2">
                                <Loading
                                    size={24}
                                    className="text-base-700"
                                    text={loading.text ?? 'Cargando...'}
                                />
                            </div>
                        ) : !notificaciones || notificaciones.length === 0 ? (
                            <div className="p-2 text-center">
                                <Text
                                    text="No tienes notificaciones"
                                    className="text-base-700 text-sm"
                                    custom
                                />
                            </div>
                        ) : (
                            notificaciones.map((notificacion: _NotificacionLog) => (
                                <div
                                    key={notificacion.notificacionLogId}
                                    onClick={() => {
                                        if (!notificacion.leida) {
                                            dispatch(
                                                actions.notificacion.marcarComoLeida(
                                                    notificacion.notificacionLogId,
                                                ),
                                            );
                                        }
                                    }}
                                    className={`p-2 border-b border-base-200 cursor-pointer hover:bg-base-50 ${
                                        !notificacion.leida ? 'bg-base-50/70' : ''
                                    }`}>
                                    <div className="flex items-start gap-2">
                                        {!notificacion.leida && (
                                            <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-600" />
                                        )}
                                        <div className="flex flex-1 flex-col gap-2">
                                            <Text
                                                className="text-base-700 text-sm font-medium"
                                                custom
                                                text={notificacion.titulo}
                                            />
                                            <Text
                                                className="text-base-500 text-xs"
                                                custom
                                                text={notificacion.mensaje}
                                            />
                                            <Text
                                                className="text-base-500 text-xs text-end"
                                                custom
                                                text={formatDateTime(notificacion.fechaCreo)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificacionesContainer;
