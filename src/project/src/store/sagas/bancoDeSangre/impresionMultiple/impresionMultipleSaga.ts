import type { PayloadAction } from '@reduxjs/toolkit';
import { put, takeLatest, takeLeading } from 'redux-saga/effects';
import { actions } from 'store/slices';
import { impresionMultipleRequest } from './impresionMultipleRequest';
import type {
    _ImpresionMultipleLocalImpresionesResponse,
    _ImpresionMultipleRequest,
    _ImpresionMultipleResponse,
} from 'models/bancoDeSangre/impresionMultiple';
import {
    getCatalogDependencies,
    getCatalogDependenciesValidation,
    getCatalogs,
} from '../../administracion/catalogos/baseCatalog/sagaCatalog';
import { apiCall } from 'src/utils/sagaUtils';

function* imprimirFragmentaciones(action: PayloadAction<_ImpresionMultipleRequest>) {
    const etiquetas: _ResponseApi<_ImpresionMultipleResponse> | null = yield* apiCall(
        impresionMultipleRequest.impresionesEtiquetasFragmentacion,
        action.payload,
    );

    if (!etiquetas) return;

    if (etiquetas.data.componentes.length === 0) {
        yield put(
            actions.general.setToast({
                id: Date.now(),
                message: 'No se encontraron fragmentaciones en el rango indicado.',
                type: 'warning',
            }),
        );
        return;
    }

    const local: _ResponseApi<_ImpresionMultipleLocalImpresionesResponse> | null = yield* apiCall(
        impresionMultipleRequest.imprimirFragmentacionesLocalImpresiones,
        etiquetas.data,
    );

    if (!local) return;

    const noImpresas = local.data.datos.flatMap((d) => d.noimpresas);

    yield put(
        actions.general.setToast({
            id: Date.now(),
            message:
                noImpresas.length > 0
                    ? `No se pudieron imprimir ${noImpresas.length} etiqueta(s): ${noImpresas.join(', ')}`
                    : 'Fragmentaciones enviadas a impresión correctamente.',
            type: noImpresas.length > 0 ? 'warning' : 'success',
        }),
    );
}

export function* watchImpresionMultipleSaga() {
    yield takeLatest(
        actions.bancoDeSangre.impresionMultiple.getCatalogDependencies.type,
        getCatalogDependencies(actions.bancoDeSangre.impresionMultiple.setCatalogDependencies),
    );
    yield takeLatest(
        actions.bancoDeSangre.impresionMultiple.getCatalogDependenciesValidation.type,
        getCatalogDependenciesValidation(
            actions.bancoDeSangre.impresionMultiple.setCatalogDependenciesValidation,
        ),
    );
    yield takeLatest(actions.bancoDeSangre.impresionMultiple.getCatalogs.type, getCatalogs);
    yield takeLeading(
        actions.bancoDeSangre.impresionMultiple.imprimirFragmentaciones.type,
        imprimirFragmentaciones,
    );
}
