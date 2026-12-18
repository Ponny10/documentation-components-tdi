import { type PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import { catalogRequest } from './requestCatalog';
import { handlersCatalogs } from 'store/sagas/administracion/catalogos/baseCatalog/handlers';

const getCatalogDependencies = (
    setActions: (data: _CatalogDependencies) => PayloadAction<_CatalogDependencies>,
) =>
    function* catalogDependencies({ payload }: PayloadAction<string>) {
        try {
            const response: _ResponseApi<_CatalogDependencies> = yield call(
                catalogRequest.getCatalogsDependencies,
                {
                    method: 'GET',
                    target: `api/VistaCatalogo?Context=${payload}`,
                },
            );
            if (response.success) {
                yield put(setActions?.(response.data));
            }
        } catch (error) {
            console.log('ERROR EN OBTENER DEPENDECIAS DE CATALOGOS ', error);
        }
    };

const getCatalogDependenciesValidation = (
    setActions: (data: _CatalogValidationResponse) => PayloadAction<_CatalogValidationResponse>,
) =>
    function* catalogDependenciesVaidation({ payload }: PayloadAction<_CatalogValidationRequest>) {
        try {
            const response: _ResponseApi<_CatalogValidationResponse> = yield call(
                catalogRequest.getCatalogsDependencies,
                {
                    method: 'POST',
                    target: `api/VistaValidacion`,
                    data: payload,
                },
            );
            if (response.success) {
                yield put(setActions?.(response.data));
            }
        } catch (error) {
            console.log('ERROR EN VALIDAR DEPENDECIAS DE CATALOGOS ', error);
        }
    };

function* getCatalogs({ payload }: PayloadAction<_CatalogValidationRequest>) {
    try {
        const response: _ResponseApi<_CatalogApiResponse> = yield call(
            catalogRequest.getCatalogsDependencies,
            {
                method: 'POST',
                target: `api/VistaCatalogo`,
                data: payload,
            },
        );
        if (response.success) {
            for (const [catalogName, catalogValue] of Object.entries(response.data)) {
                const handler = handlersCatalogs[catalogName];

                if (handler) {
                    yield* handler({
                        data: catalogValue.data,
                        lastUpdated: catalogValue.lastUpdated,
                    });
                }
            }
        }
    } catch (error) {
        console.log('ERROR EN OBTENER DEPENDECIAS DE CATALOGOS ', error);
    }
}

export { getCatalogDependencies, getCatalogDependenciesValidation, getCatalogs };
