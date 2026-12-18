import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import { egresosExternosPuestoSangradoRequest } from './egresosExternosPuestoSangradoRequest';
import type {
    _EgresoExternoPuestoSangrado,
    _EgresoExternoPuestoSangradoCreateRequest,
    _EgresoExternoPuestoSangradoSearchApiResponse,
    _EgresoExternoPuestoSangradoSearchRequest,
    _EgresoExternoPuestoSangradoUnidadDisponible,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';

type _CatalogMaybeWrapped<T> =
    | _DataCatalog<T>
    | _ResponseApiData<T>
    | {
          Data?: _DataCatalog<T>;
          data?: _DataCatalog<T> | _ResponseApiData<T>;
          metadata?: _Metadata;
      };

type _ListMaybeWrapped<T> =
    | T[]
    | {
          Data?: T[];
          data?: T[];
      };

const showToast = (message: string, type: 'error' | 'warning' | 'success' | 'info' = 'error') =>
    actions.general.setToast({
        id: Date.now(),
        message,
        type,
    });

function unwrapEgreso(
    response:
        | _EgresoExternoPuestoSangrado
        | { data?: _EgresoExternoPuestoSangrado; Data?: _EgresoExternoPuestoSangrado },
) {
    if ('egresoExternoPuestoSangradoId' in response) return response;
    return response.data ?? response.Data ?? null;
}

function normalizeSearchResponse(
    response: _EgresoExternoPuestoSangradoSearchApiResponse,
): _ResponseApiData<_EgresoExternoPuestoSangrado> {
    const catalog = unwrapCatalog(response);

    return {
        data: {
            ...catalog,
            info: {
                ...catalog.info,
                pages: Math.max(catalog.info.pages, 1),
            },
        },
        metadata:
            'metadata' in response
                ? response.metadata
                : {
                      vista: {
                          id: 0,
                          nombre: '',
                      },
                  },
    };
}

function unwrapCatalog<T>(response: _CatalogMaybeWrapped<T>): _DataCatalog<T> {
    if ('results' in response) return response;
    if ('metadata' in response && response.data && 'results' in response.data) {
        return response.data;
    }
    if ('data' in response && response.data && 'data' in response.data) {
        return response.data.data;
    }
    if ('data' in response && response.data && 'results' in response.data) {
        return response.data;
    }
    if ('Data' in response && response.Data) return response.Data;

    return {
        info: {
            count: 0,
            pages: 1,
            currentPage: 1,
            pageSize: 10,
            next: '',
            prev: '',
        },
        results: [],
    };
}

function unwrapList<T>(response: _ListMaybeWrapped<T>): T[] {
    if (Array.isArray(response)) return response;
    return response.data ?? response.Data ?? [];
}

function getEgresoId(response: unknown) {
    const keys = [
        'egresoExternoPuestoSangradoId',
        'EgresoExternoPuestoSangradoId',
        'data.egresoExternoPuestoSangradoId',
        'data.EgresoExternoPuestoSangradoId',
        'Data.egresoExternoPuestoSangradoId',
        'Data.EgresoExternoPuestoSangradoId',
    ];

    for (const key of keys) {
        const value = key.split('.').reduce<unknown>((current, segment) => {
            if (!current || typeof current !== 'object') return undefined;
            return (current as Record<string, unknown>)[segment];
        }, response);
        const numericValue = Number(value);
        if (Number.isFinite(numericValue) && numericValue > 0) return numericValue;
    }

    return null;
}

function* getSearch({ payload }: PayloadAction<_EgresoExternoPuestoSangradoSearchRequest>) {
    try {
        const response: _ResponseApi<_EgresoExternoPuestoSangradoSearchApiResponse> = yield call(
            egresosExternosPuestoSangradoRequest.search,
            payload,
        );

        if (response.success) {
            yield put(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.setSearch(
                    normalizeSearchResponse(response.data),
                ),
            );
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR SEARCH EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* getById({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<
            | _EgresoExternoPuestoSangrado
            | { data?: _EgresoExternoPuestoSangrado; Data?: _EgresoExternoPuestoSangrado }
        > = yield call(egresosExternosPuestoSangradoRequest.getById, payload);

        if (response.success) {
            const egreso = unwrapEgreso(response.data);
            if (egreso) {
                yield put(actions.bancoDeSangre.egresosExternosPuestoSangrado.setSelected(egreso));
                return;
            }
        }

        yield put(showToast('No fue posible cargar el egreso.'));
    } catch (error) {
        console.log('ERROR GET BY ID EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* getAvailableUnits() {
    try {
        const response: _ResponseApi<_EgresoExternoPuestoSangradoUnidadDisponible[]> = yield call(
            egresosExternosPuestoSangradoRequest.getAvailableUnits,
        );

        if (response.success) {
            yield put(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.setAvailableUnits(
                    unwrapList(response.data),
                ),
            );
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR AVAILABLE UNITS EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* scanAvailableUnit({ payload }: PayloadAction<string>) {
    try {
        const response: _ResponseApi<_EgresoExternoPuestoSangradoUnidadDisponible> = yield call(
            egresosExternosPuestoSangradoRequest.getAvailableUnitByBolsa,
            payload,
        );

        if (response.success) {
            yield put(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.setScannedUnit(response.data),
            );
            return;
        }

        yield put(showToast(response.errors[0].message));
        yield put(actions.bancoDeSangre.egresosExternosPuestoSangrado.setScannedUnit(null));
    } catch (error) {
        console.log('ERROR SCAN UNIT EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* getCombos() {
    try {
        const unidadMedicaResponse: _ResponseApi<_ItemCatalog[]> = yield call(
            egresosExternosPuestoSangradoRequest.getCombos,
        );

        yield put(
            actions.bancoDeSangre.egresosExternosPuestoSangrado.setCombos({
                unidadMedica: unidadMedicaResponse.success ? unidadMedicaResponse.data : [],
            }),
        );
    } catch (error) {
        console.log('ERROR COMBOS EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* getMotivosSalida() {
    try {
        const response: _ResponseApi<_ItemCatalog[]> = yield call(
            egresosExternosPuestoSangradoRequest.getMotivosSalida,
        );

        if (response.success) {
            yield put(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.setMotivosSalida(response.data),
            );
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR MOTIVOS SALIDA EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* create({ payload }: PayloadAction<_EgresoExternoPuestoSangradoCreateRequest>) {
    try {
        const response: _ResponseApi<_EgresoExternoPuestoSangrado> = yield call(
            egresosExternosPuestoSangradoRequest.create,
            payload,
        );

        if (response.success) {
            yield put(
                showToast(
                    'Egreso externo de puesto de sangrado guardado correctamente.',
                    'success',
                ),
            );
            yield put(
                actions.bancoDeSangre.egresosExternosPuestoSangrado.setSaved(
                    getEgresoId(response.data),
                ),
            );
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR CREATE EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* printComprobante({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<null> = yield call(
            egresosExternosPuestoSangradoRequest.printComprobante,
            payload,
        );

        if (response.success) {
            yield put(showToast('Comprobante enviado a impresión correctamente.', 'success'));
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR PRINT EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

function* viewComprobante({ payload }: PayloadAction<number>) {
    try {
        const response: _ResponseApi<{ url: string }> = yield call(
            egresosExternosPuestoSangradoRequest.viewComprobante,
            payload,
        );

        if (response.success) {
            window.open(response.data.url, '_blank', 'noopener,noreferrer');
            return;
        }

        yield put(showToast(response.errors[0].message));
    } catch (error) {
        console.log('ERROR VIEW EGRESO EXTERNO PUESTO SANGRADO', error);
    }
}

export function* watchEgresosExternosPuestoSangradoSaga() {
    yield takeLatest(actions.bancoDeSangre.egresosExternosPuestoSangrado.getSearch.type, getSearch);
    yield takeLatest(actions.bancoDeSangre.egresosExternosPuestoSangrado.getById.type, getById);
    yield takeLatest(
        actions.bancoDeSangre.egresosExternosPuestoSangrado.getAvailableUnits.type,
        getAvailableUnits,
    );
    yield takeLatest(
        actions.bancoDeSangre.egresosExternosPuestoSangrado.scanAvailableUnit.type,
        scanAvailableUnit,
    );
    yield takeLatest(actions.bancoDeSangre.egresosExternosPuestoSangrado.getCombos.type, getCombos);
    yield takeLatest(
        actions.bancoDeSangre.egresosExternosPuestoSangrado.getMotivosSalida.type,
        getMotivosSalida,
    );
    yield takeLatest(actions.bancoDeSangre.egresosExternosPuestoSangrado.create.type, create);
    yield takeLatest(
        actions.bancoDeSangre.egresosExternosPuestoSangrado.printComprobante.type,
        printComprobante,
    );
    yield takeLatest(
        actions.bancoDeSangre.egresosExternosPuestoSangrado.viewComprobante.type,
        viewComprobante,
    );
}
