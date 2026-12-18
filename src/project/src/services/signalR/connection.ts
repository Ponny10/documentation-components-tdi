import {
    HubConnectionBuilder,
    HubConnection,
    LogLevel,
    HttpTransportType,
} from '@microsoft/signalr';
import { getAccesToken } from 'store/index';
import appSettings from 'src/environment/index';

let connection: HubConnection | null = null;

export const getConnection = () => {
    if (!connection) {
        connection = new HubConnectionBuilder()
            .withUrl(`${appSettings.url}/hubs/notificaciones`, {
                accessTokenFactory: () => getAccesToken(),
                transport: HttpTransportType.WebSockets,
            })
            .configureLogging(LogLevel.Warning)
            .withAutomaticReconnect()
            .build();
    }
    return connection;
};
