import type { PayloadAction } from '@reduxjs/toolkit';
import { put, takeEvery, takeLeading } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { ubicacionRequest } from './ubicacionRequest';
import type {
    _EstadosRequest,
    _LocalidadesRequest,
    _MunicipiosRequest,
} from 'models/general/ubicacion';
import { apiCall } from 'src/utils/sagaUtils';
import type { _LocalidadResponse } from 'models/administracion/catalogos/localidad';
import type { _EstadoResponse } from 'models/administracion/catalogos/estado';
import type { _MunicipioResponse } from 'models/administracion/catalogos/municipio';

function* getPaises() {
    const response: _ResponseApi<_ItemCatalog[]> | null = yield* apiCall(
        ubicacionRequest.getPaises,
    );
    if (response) {
        yield put(actions.ubicacion.setPaises(response.data));
    }
}

function* getEstados({ payload }: PayloadAction<_EstadosRequest>) {
    const response: _ResponseApi<_ResponseApiData<_EstadoResponse>> | null = yield* apiCall(
        ubicacionRequest.getEstados,
        payload.paisFk,
    );
    if (response) {
        yield put(
            actions.ubicacion.setEstados({
                context: payload.context,
                data: response.data,
            }),
        );
    }
}

function* getMunicipios({ payload }: PayloadAction<_MunicipiosRequest>) {
    const response: _ResponseApi<_ResponseApiData<_MunicipioResponse>> | null = yield* apiCall(
        ubicacionRequest.getMunicipios,
        payload.estadoFk,
    );
    if (response) {
        yield put(
            actions.ubicacion.setMunicipios({
                context: payload.context,
                data: response.data,
            }),
        );
    }
}

function* getLocalidades({ payload }: PayloadAction<_LocalidadesRequest>) {
    const response: _ResponseApi<_ResponseApiData<_LocalidadResponse>> | null = yield* apiCall(
        ubicacionRequest.getLocalidades,
        payload.municipioFk,
    );
    if (response) {
        yield put(
            actions.ubicacion.setLocalidades({
                context: payload.context,
                data: response.data,
            }),
        );
    }
}

export function* watchUbicacionSagas() {
    yield takeLeading(actions.ubicacion.getPaises.type, getPaises);
    yield takeEvery(actions.ubicacion.getEstados.type, getEstados);
    yield takeEvery(actions.ubicacion.getMunicipios.type, getMunicipios);
    yield takeEvery(actions.ubicacion.getLocalidades.type, getLocalidades);
}
