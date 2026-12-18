import { call, put, select, takeEvery, takeLatest } from 'redux-saga/effects';
import type { SagaIterator } from 'redux-saga';
import {
    fragmentacionesActions,
    selectSelectedComponentIds,
    selectSelectedFolioNumbers,
    selectBolsas,
    selectBolsaFragmentacionParams,
} from 'store/slices/bancoDeSangre/fragmentaciones';
import { componenteRequest } from 'store/sagas/administracion/catalogos/componente/componenteRequest';
import { bolsasRequest } from 'store/sagas/bancoDeSangre/bolsas/bolsasRequest'; // ajusta el path real
import { fragmentacionesRequest } from 'store/sagas/bancoDeSangre/fragmentaciones/fragmentacionesRequest'; // ajusta el path real
import type {
    _BolsaFraccionamiento,
    _Fragmentacion,
    _FragmentacionComponenteItem,
    _FragmentacionCrearPorFolioRequest,
} from 'models/bancoDeSangre/fragmentaciones';
import type {
    _BolsaFragmentacionSearchParams,
    _FragmentarBolsasRequest,
    _FragmentarBolsasResponse,
} from 'models/bancoDeSangre/bolsas';
import type { PayloadAction } from '@reduxjs/toolkit';
import { actions } from 'store/slices';
import { apiCall, withLoading, withLoadingByPayload } from 'src/utils/sagaUtils';

function* getFragmentacionComponentes(): SagaIterator<void> {
    try {
        const response: _ResponseApi<_FragmentacionComponenteItem[]> = yield call(
            componenteRequest.combo,
        );

        if (response.success) {
            const componentes: _FragmentacionComponenteItem[] = response.data.map(
                (item: _FragmentacionComponenteItem) => ({
                    id: item.id,
                    descripcion: item.descripcion,
                }),
            );

            yield put(fragmentacionesActions.setComponentes(componentes));
        }
    } catch (error) {
        console.error('Error al obtener componentes:', error);
    }
}

function* fragmentarBolsasSaga(): SagaIterator<void> {
    const selectedComponentIds: (number | string)[] = yield select(selectSelectedComponentIds);
    const selectedFolios: number[] = yield select(selectSelectedFolioNumbers);

    const requestPayload: _FragmentarBolsasRequest = {
        componentesSelected: selectedComponentIds.map((id) => ({
            componenteId: Number(id),
        })),
        folioBolsas: selectedFolios.map((folio) => ({
            folio: String(folio),
        })),
    };

    const response = yield* apiCall<_FragmentarBolsasResponse>(
        bolsasRequest.fragmentarBolsas,
        requestPayload,
    );

    if (response) {
        yield put(fragmentacionesActions.setBolsasFragmentadas(response.data));
        yield put(fragmentacionesActions.clearSelection());
        yield put(fragmentacionesActions.clearFoliosBolsas());
    }
}

function* guardarFragmentacionesSaga(): SagaIterator<void> {
    const bolsas: _BolsaFraccionamiento[] = yield select(selectBolsas);

    const bolsasFragmentadas = bolsas.filter((b) => b.fragmentada);

    const requestPayload: _FragmentacionCrearPorFolioRequest = {
        fragmentaciones: bolsasFragmentadas.map((bolsa) => ({
            folio: bolsa.bolsaClave,
            componentes: bolsa.componente.map((c) => ({
                componenteId: c.componenteFk as number,
                volumen: parseFloat(c.volumen) || 0,
            })),
        })),
    };

    const response = yield* apiCall(fragmentacionesRequest.crearPorFolio, requestPayload);

    if (response) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Fragmentaciones guardadas exitosamente.',
                type: 'success',
            }),
        );
        yield put(fragmentacionesActions.clearSelection());
        yield put(fragmentacionesActions.clearFoliosBolsas());

        const params: _BolsaFragmentacionSearchParams = yield select(
            selectBolsaFragmentacionParams,
        );
        if (params.desde || params.hasta) {
            yield put(fragmentacionesActions.getBolsasFragmentacion(params));
        }
    }
}

function* revertirBolsaSaga({ payload: folio }: PayloadAction<string>): SagaIterator<void> {
    const response = yield* apiCall<_Fragmentacion>(fragmentacionesRequest.revertirPorFolio, {
        folio,
    });

    if (response) {
        // Refresca desde el backend con el rango actual
        const params: _BolsaFragmentacionSearchParams = yield select(
            selectBolsaFragmentacionParams,
        );
        yield put(fragmentacionesActions.getBolsasFragmentacion(params));
    }
}

function* pasarBolsaAAlmacenSaga({ payload: folio }: PayloadAction<string>): SagaIterator<void> {
    const response = yield* apiCall<_Fragmentacion[]>(fragmentacionesRequest.pasarAAlmacen, folio);

    if (response) {
        const params: _BolsaFragmentacionSearchParams = yield select(
            selectBolsaFragmentacionParams,
        );
        yield put(fragmentacionesActions.getBolsasFragmentacion(params));

        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'Fragmentaciones enviadas a almacén exitosamente.',
                type: 'success',
            }),
        );
    }
}

export function* watchFragmentacionSaga(): SagaIterator<void> {
    yield takeLatest(fragmentacionesActions.getComponentes.type, getFragmentacionComponentes);

    yield takeLatest(
        fragmentacionesActions.fragmentar.type,
        withLoading(fragmentacionesActions.setLoadingFragmentar, fragmentarBolsasSaga),
    );

    yield takeLatest(
        fragmentacionesActions.guardarFragmentaciones.type,
        withLoading(fragmentacionesActions.setLoadingGuardar, guardarFragmentacionesSaga),
    );

    yield takeEvery(
        fragmentacionesActions.revertirBolsa.type,
        withLoadingByPayload<string>(
            (folio, loading) => fragmentacionesActions.setLoadingRevertirBolsa({ folio, loading }),
            revertirBolsaSaga,
        ),
    );

    yield takeEvery(
        fragmentacionesActions.pasarBolsaAAlmacen.type,
        withLoadingByPayload<string>(
            (folio, loading) => fragmentacionesActions.setLoadingPasarAAlmacen({ folio, loading }),
            pasarBolsaAAlmacenSaga,
        ),
    );
}
