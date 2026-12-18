import type { PayloadAction } from '@reduxjs/toolkit';
import type {
    _BolsaFragmentacionSearchParams,
    _BolsaFragmentacionSearchResponse,
} from 'models/bancoDeSangre/bolsas';
import { apiCall, withLoading } from 'src/utils/sagaUtils';
import { bolsasRequest } from './bolsasRequest';
import { put, takeLatest } from 'redux-saga/effects';
import { actions } from 'store/slices';

function* getSearchBolsaFragmentacion({ payload }: PayloadAction<_BolsaFragmentacionSearchParams>) {
    const params = Object.fromEntries(
        Object.entries(payload).filter(([, value]) => value !== undefined && value !== ''),
    ) as _BolsaFragmentacionSearchParams;

    const response = yield* apiCall<_BolsaFragmentacionSearchResponse>(
        bolsasRequest.bolsaFragmentacionSearch,
        params,
    );

    if (response) {
        yield put(actions.bancoDeSangre.fragmentaciones.setBolsasFragmentacion(response.data));
    }
}

export function* watchBolsasSaga() {
    yield takeLatest(
        actions.bancoDeSangre.fragmentaciones.getBolsasFragmentacion.type,
        withLoading(
            actions.bancoDeSangre.fragmentaciones.setLoadingBuscar,
            getSearchBolsaFragmentacion,
        ),
    );
}
