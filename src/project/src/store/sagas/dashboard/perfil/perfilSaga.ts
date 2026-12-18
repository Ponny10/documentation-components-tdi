import { put, takeLatest } from 'redux-saga/effects';

import { actions } from 'store/slices';
import { perfilRequest } from './perfilRequest';
import { apiCall } from 'src/utils/sagaUtils';

function* getCombos() {
    const response: _ResponseApi<_ItemCatalog[]> | null = yield apiCall(perfilRequest.combo);
    if (response?.success) {
        yield put(actions.dashboard.perfil.setPerfilCombo(response.data));
    }
}

export function* watchPerfilSagas() {
    yield takeLatest(actions.dashboard.perfil.getCombo.type, getCombos);
}
