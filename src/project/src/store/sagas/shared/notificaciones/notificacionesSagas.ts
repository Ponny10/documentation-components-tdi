import { actions } from 'store/slices';
import { call, put, take, cancel, select, spawn } from 'redux-saga/effects';
import { eventChannel, type EventChannel, type Task } from 'redux-saga';
import { logActions } from 'store/slices/auth/logSlice';
import { notificacionesActions } from 'store/slices/general/notificaciones';
import { soundService } from 'src/services/soundService';
import type { HubConnection } from '@microsoft/signalr';
import type { NotificacionEvent } from 'models/general/notificacion';
import type { RootState } from 'store/index';

const loadConnection = () => import('src/services/signalR/connection');

function createNotificationChannel(connection: HubConnection): EventChannel<NotificacionEvent> {
    return eventChannel((emit) => {
        connection.on('NotificacionRecibida', (data) => {
            emit({ type: 'NotificacionRecibida', data });
        });
        connection.on('CanalConectado', () => {});

        connection.onreconnecting((error) => console.log('⚠️ Reconectando...', error));
        connection.onreconnected(() => console.log('✅ Reconectado'));

        return () => {
            console.log('Desconectarse');
            connection.off('NotificacionRecibida');
            connection.off('CanalConectado');
        };
    });
}

export function* watchNotificacionSagas() {
    let isAuthenticated: boolean = yield select(
        (state: RootState) => state.auth.log.isAuthenticated,
    );

    while (true) {
        if (!isAuthenticated) {
            yield take([
                logActions.setLogin.type,
                logActions.restoreSession.type,
                logActions.refresAccessToken.type,
            ]);
        }
        isAuthenticated = false;
        const task: Task = yield spawn(connectAndListen);

        yield take([logActions.signOut.type]);
        yield cancel(task);

        const { getConnection }: typeof import('src/services/signalR/connection') =
            yield call(loadConnection);
        const connection = getConnection();
        try {
            yield call([connection, connection.stop]);
        } catch (error) {
            console.error('Error al desconectar notificaciones:', error);
        }
    }
}

function* connectAndListen() {
    const { getConnection }: typeof import('src/services/signalR/connection') =
        yield call(loadConnection);
    const connection = getConnection();

    const channel: EventChannel<NotificacionEvent> = yield call(
        createNotificationChannel,
        connection,
    );
    try {
        yield call([connection, connection.start]);

        while (true) {
            const event: NotificacionEvent = yield take(channel);
            switch (event.type) {
                case 'NotificacionRecibida':
                    yield put(notificacionesActions.agregarNotificacion(event.data));
                    yield put(
                        actions.general.setToast({
                            id: Date.now(),
                            message: event.data.mensaje,
                            type: 'info',
                        }),
                    );
                    yield call(soundService.play, 'notification');
                    break;
                case 'CanalConectado':
                    console.log('Conectado');

                    yield put(notificacionesActions.agregarNotificacion(event.data));
                    yield put({ type: 'ordenes/refrescarLista' });
                    break;
            }
        }
    } catch (error) {
        console.error('Error en conexión de notificaciones:', error);
    } finally {
        channel.close();
    }
}
