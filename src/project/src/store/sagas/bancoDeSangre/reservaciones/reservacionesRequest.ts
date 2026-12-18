import type { _ReservacionRequest, _ReservacionResponse } from "models/bancoDeSangre/reservaciones";
import { catalogRequestFactoryApiCall } from "store/sagas/administracion/catalogos/baseCatalog/catalogRequestFactoryApiCall";

export const reservacionesRequest = catalogRequestFactoryApiCall<_ReservacionRequest, _ReservacionResponse>({
    baseUrl: 'api/Reservaciones',
    comboUrl: () => `api/Reservaciones/Combo`,
    searchUrl: () => `api/Reservaciones/Search`,
});