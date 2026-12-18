import { put, select, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type { RootState } from 'store/index';
import { encuestaRequest } from './encuestaRequest';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../baseCatalog/sagaCatalog';
import type {
    _Encuesta,
    _EncuestaCompleteMapped,
    _EncuestaCompleteResponse,
    _EncuestaResponse,
} from 'models/administracion/catalogos/encuesta';
import type { _SchemaEncuesta } from 'pages/administracion/catalogos/encuesta/schemaEncuesta';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import { apiCall } from 'src/utils/sagaUtils';
import { encuestaMapper } from './encuestaMapper';
import { encuestaCompleteMapper } from './encuestaCompleteMapper';

const pagination = (state: RootState) =>
    state.administracion.catalogos.encuestaReducer.response.data.info;

function* getPreferences({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        encuestaRequest.getPreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaActions.setOrderColumns(
                encuestaMapper.fromApiOrderColumns(response.data),
            ),
        );
    }
}

function* setUpdatetOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    const response: _ResponseApi<_OrderColumnsResponse[]> | null = yield* apiCall(
        encuestaRequest.updatePreferences,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaActions.getOrderColumns(payload[0].vistaId),
        );
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Preferencias de columnas actualizadas',
                type: 'success',
            }),
        );
    }
}

function* getSearchEncuesta({ payload }: PayloadAction<_RequestParamsSearch>) {
    const response: _ResponseApi<_ResponseApiData<_EncuestaResponse>> | null = yield* apiCall(
        encuestaRequest.search,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaActions.getOrderColumns(
                response.data.metadata.vista.id,
            ),
        );
        yield put(
            actions.administracion.catalogos.encuestaActions.setSearchEncuesta(
                encuestaMapper.fromApi(response.data),
            ),
        );
    }
}

function* addEncuesta({ payload }: PayloadAction<_SchemaEncuesta>) {
    const response: _ResponseApi<_EncuestaResponse> | null = yield* apiCall(
        encuestaRequest.add,
        payload,
    );
    if (response) {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta agregado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.encuestaActions.getSearchEncuesta({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* updateEncuesta({ payload }: PayloadAction<_UpdateRequestCatalog<_SchemaEncuesta>>) {
    const response: _ResponseApi<_EncuestaResponse> | null = yield* apiCall(
        encuestaRequest.update,
        payload,
    );
    if (response) {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta actualizado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.encuestaActions.getSearchEncuesta({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* deleteEncuesta({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_EncuestaResponse> | null = yield* apiCall(
        encuestaRequest.delete,
        payload,
    );
    if (response) {
        const { currentPage, pageSize }: _PaginationInfo = yield select(pagination);

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta eliminado correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.encuestaActions.getSearchEncuesta({
                busqueda: '',
                page: currentPage,
                pageSize: pageSize,
            }),
        );
    }
}

function* getEncuestaComplete({ payload }: PayloadAction<number>) {
    const response: _ResponseApi<_EncuestaCompleteResponse> | null = yield* apiCall(
        encuestaRequest.getEncuestaComplete,
        payload,
    );
    if (response) {
        yield put(
            actions.administracion.catalogos.encuestaActions.setCompleteEncuesta(
                encuestaCompleteMapper.fromApiComplete(response.data),
            ),
        );
    }
}

function* saveCompleteEncuesta({ payload }: PayloadAction<_EncuestaCompleteMapped>) {
    const body = encuestaCompleteMapper.toApiComplete(payload);
    console.log(body);
    const response: _ResponseApi<_EncuestaCompleteResponse> | null = yield* apiCall(
        encuestaRequest.createComplete,
        {
            encuesta: body.encuesta,
            secciones: body.secciones.slice(0, -1),
        },
    );

    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Encuesta guardada correctamente.',
                type: 'success',
            }),
        );
        yield put(
            actions.administracion.catalogos.encuestaActions.getCompleteEncuesta(
                body.encuesta.encuestaId,
            ),
        );
    }
}

export function* watchEncuestaSagas() {
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.getCatalogDependencies.type,
        getCatalogDependencies(
            actions.administracion.catalogos.encuestaActions.setCatalogDependencies,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.administracion.catalogos.encuestaActions.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.getCatalogs.type,
        getCatalogs,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.setUpdatetOrderColumns.type,
        setUpdatetOrderColumns,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.getOrderColumns.type,
        getPreferences,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.getSearchEncuesta.type,
        getSearchEncuesta,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.addEncuesta.type,
        addEncuesta,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.updateEncuesta.type,
        updateEncuesta,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.deleteEncuesta.type,
        deleteEncuesta,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.getCompleteEncuesta.type,
        getEncuestaComplete,
    );
    yield takeLatest(
        actions.administracion.catalogos.encuestaActions.saveCompleteEncuesta.type,
        saveCompleteEncuesta,
    );
}
