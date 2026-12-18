import type { PayloadAction } from '@reduxjs/toolkit';
import { put, select, takeLatest, takeLeading } from 'redux-saga/effects';
import type { _OrderColumnsRequest } from 'models/administracion/catalogos/baseCatalog';
import type {
    _FallaEquipoLIS,
    _OperacionFallaEquipoLIS,
} from 'models/administracion/catalogos/fallaEquipoLIS';
import type { RootState } from 'store/index';
import { actions } from 'store/slices';
import { apiCall } from 'utils/sagaUtils';
import { equipoLISRequest } from '../equipo/equipoRequest';
import { fallaEquipoLISRequest } from './fallaEquipoLISRequest';

const selectCatalogo = (state: RootState) => state.administracion.catalogos.fallaEquipoLISReducer;

function* getSearch({ payload }: PayloadAction<_RequestParamsSearch>) {
    const catalogo = actions.administracion.catalogos.fallaEquipoLISActions;
    const response = yield* apiCall(fallaEquipoLISRequest.search, payload);
    if (!response?.data) return;

    yield put(catalogo.setSearch(response.data));
    const vistaId = response.data.metadata?.vista.id;
    if (vistaId) yield put(catalogo.getOrderColumns(vistaId));
}

function* getEquipos() {
    const response = yield* apiCall(equipoLISRequest.combo);
    if (response?.data) {
        yield put(
            actions.administracion.catalogos.equipoActions.setComboEquipoLIS({
                data: response.data,
                lastUpdated: new Date(),
            }),
        );
    }
}

function* operarFalla({ payload }: PayloadAction<_OperacionFallaEquipoLIS>) {
    const catalogo = actions.administracion.catalogos.fallaEquipoLISActions;
    yield put(catalogo.setEstadoOperacion('enCurso'));

    let response: _ApiSuccess<_FallaEquipoLIS> | null;
    let resultado: string;
    switch (payload.tipo) {
        case 'registrar':
            response = yield* apiCall(fallaEquipoLISRequest.add, payload.data);
            resultado = 'registrada';
            break;
        case 'editar':
            response = yield* apiCall(fallaEquipoLISRequest.editar, payload.id, payload.data);
            resultado = 'actualizada';
            break;
        case 'cambiarEstatus':
            response = yield* apiCall(
                fallaEquipoLISRequest.cambiarEstatus,
                payload.id,
                payload.transicion,
            );
            resultado = payload.transicion === 'Cerrar' ? 'cerrada' : 'cancelada';
            break;
    }

    if (!response) {
        yield put(catalogo.setEstadoOperacion('inactiva'));
        return;
    }

    yield put(catalogo.setEstadoOperacion('exitosa'));
    yield put(
        actions.general.setToast({
            id: crypto.randomUUID(),
            message: `Falla de equipo LIS ${resultado} correctamente.`,
            type: 'success',
        }),
    );

    const { busqueda, response: listado }: ReturnType<typeof selectCatalogo> =
        yield select(selectCatalogo);
    const { currentPage, pageSize } = listado.data.info;
    yield put(catalogo.getSearch({ busqueda, page: currentPage, pageSize }));
}

function* enviarCorreo({ payload: id }: PayloadAction<number>) {
    const catalogo = actions.administracion.catalogos.fallaEquipoLISActions;
    yield put(catalogo.setFallaIdEnviandoCorreo(id));

    try {
        const response = yield* apiCall(fallaEquipoLISRequest.enviarCorreo, id);
        if (!response) return;

        yield put(
            actions.general.setToast({
                id: crypto.randomUUID(),
                message: `Se envió el correo de la falla #${id}.`,
                type: 'success',
            }),
        );
    } finally {
        yield put(catalogo.setFallaIdEnviandoCorreo(null));
    }
}

function* getOrderColumns({ payload }: PayloadAction<number>) {
    const response = yield* apiCall(fallaEquipoLISRequest.getPreferences, payload);
    if (response?.data) {
        yield put(
            actions.administracion.catalogos.fallaEquipoLISActions.setOrderColumns(response.data),
        );
    }
}

function* updateOrderColumns({ payload }: PayloadAction<_OrderColumnsRequest[]>) {
    if (!payload.length) return;
    const response = yield* apiCall(fallaEquipoLISRequest.updatePreferences, payload);
    if (response) {
        yield put(
            actions.administracion.catalogos.fallaEquipoLISActions.getOrderColumns(
                payload[0].vistaId,
            ),
        );
    }
}

export function* watchFallaEquipoLISSagas() {
    const catalogo = actions.administracion.catalogos.fallaEquipoLISActions;
    yield takeLatest(catalogo.getSearch.type, getSearch);
    yield takeLeading(catalogo.getEquipos.type, getEquipos);
    yield takeLeading(catalogo.operarFalla.type, operarFalla);
    yield takeLeading(catalogo.enviarCorreo.type, enviarCorreo);
    yield takeLatest(catalogo.getOrderColumns.type, getOrderColumns);
    yield takeLeading(catalogo.updateOrderColumns.type, updateOrderColumns);
}
