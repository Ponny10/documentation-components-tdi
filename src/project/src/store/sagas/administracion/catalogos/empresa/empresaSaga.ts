import { call, put, takeLatest } from 'redux-saga/effects';
import type { PayloadAction } from '@reduxjs/toolkit';

import { actions } from 'store/slices';
import type {
    _EmpresaConfiguracion,
    _EmpresaConfiguracionRequest,
} from 'models/administracion/catalogos/empresa';
import { empresaRequest } from './empresaRequest';

const comboTargets = {
    delegaciones: 'api/Delegacion/Combo',
    jefesServicio: 'api/UsuariosInterno/Combo',
    paises: 'api/Pais/Combo',
    servicios: 'api/ServicioMedico/Combo',
    tiposBancoSangre: 'api/TipoBancoSangre/Combo',
    unidadesMedicas: 'api/UnidadMedica/Combo',
};

function* getCombo(target: string) {
    const response: _ResponseApi<_ItemCatalog[]> = yield call(empresaRequest.getCombo, target);
    return response.success ? response.data : [];
}

function* getEmpresaCombos() {
    try {
        const delegaciones: _ItemCatalog[] = yield* getCombo(comboTargets.delegaciones);
        const jefesServicio: _ItemCatalog[] = yield* getCombo(comboTargets.jefesServicio);
        const paises: _ItemCatalog[] = yield* getCombo(comboTargets.paises);
        const servicios: _ItemCatalog[] = yield* getCombo(comboTargets.servicios);
        const tiposBancoSangre: _ItemCatalog[] = yield* getCombo(comboTargets.tiposBancoSangre);
        const unidadesMedicas: _ItemCatalog[] = yield* getCombo(comboTargets.unidadesMedicas);

        yield put(
            actions.administracion.catalogos.empresaActions.setEmpresaCombos({
                delegaciones,
                jefesServicio,
                paises,
                servicios,
                tiposBancoSangre,
                unidadesMedicas,
            }),
        );
    } catch (error) {
        console.log('ERROR AL OBTENER COMBOS EMPRESA ', error);
    }
}

function* getEmpresaEstados({ payload }: PayloadAction<number>) {
    try {
        if (!payload) {
            yield put(actions.administracion.catalogos.empresaActions.resetEmpresaEstados());
            return;
        }

        const estados: _ItemCatalog[] = yield* getCombo(`api/Estado/Combo/Pais/${payload}`);
        yield put(actions.administracion.catalogos.empresaActions.setEmpresaCombos({ estados }));
    } catch (error) {
        console.log('ERROR AL OBTENER ESTADOS EMPRESA ', error);
    }
}

function* getEmpresaMunicipios({ payload }: PayloadAction<number>) {
    try {
        if (!payload) {
            yield put(actions.administracion.catalogos.empresaActions.resetEmpresaMunicipios());
            return;
        }

        const municipios: _ItemCatalog[] = yield* getCombo(`api/Municipio/Combo/Estado/${payload}`);
        yield put(
            actions.administracion.catalogos.empresaActions.setEmpresaCombos({ municipios }),
        );
    } catch (error) {
        console.log('ERROR AL OBTENER MUNICIPIOS EMPRESA ', error);
    }
}

function* getEmpresaConfiguracion() {
    try {
        const response: _ResponseApi<_EmpresaConfiguracion> = yield call(
            empresaRequest.getConfiguracion,
        );

        if (response.success) {
            yield put(
                actions.administracion.catalogos.empresaActions.setEmpresaConfiguracion(
                    response.data,
                ),
            );
        } else {
            yield put(actions.administracion.catalogos.empresaActions.setEmpresaLoading(false));
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        yield put(actions.administracion.catalogos.empresaActions.setEmpresaLoading(false));
        console.log('ERROR AL OBTENER EMPRESA ', error);
    }
}

function* updateEmpresaConfiguracion({
    payload,
}: PayloadAction<_EmpresaConfiguracionRequest>) {
    try {
        const response: _ResponseApi<_EmpresaConfiguracion> = yield call(
            empresaRequest.updateConfiguracion,
            payload,
        );

        if (response.success) {
            yield put(
                actions.administracion.catalogos.empresaActions.setEmpresaConfiguracion(
                    response.data,
                ),
            );
            yield put(actions.auth.log.getEmpresaLogin());
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: 'Empresa actualizada correctamente.',
                    type: 'success',
                }),
            );
        } else {
            yield put(actions.administracion.catalogos.empresaActions.setEmpresaLoading(false));
            yield put(
                actions.general.setToast({
                    id: Date.now(),
                    message: response.errors[0].message,
                    type: 'error',
                }),
            );
        }
    } catch (error) {
        yield put(actions.administracion.catalogos.empresaActions.setEmpresaLoading(false));
        console.log('ERROR AL ACTUALIZAR EMPRESA ', error);
    }
}

export function* watchEmpresaSagas() {
    yield takeLatest(
        actions.administracion.catalogos.empresaActions.getEmpresaCombos.type,
        getEmpresaCombos,
    );
    yield takeLatest(
        actions.administracion.catalogos.empresaActions.getEmpresaEstados.type,
        getEmpresaEstados,
    );
    yield takeLatest(
        actions.administracion.catalogos.empresaActions.getEmpresaMunicipios.type,
        getEmpresaMunicipios,
    );
    yield takeLatest(
        actions.administracion.catalogos.empresaActions.getEmpresaConfiguracion.type,
        getEmpresaConfiguracion,
    );
    yield takeLatest(
        actions.administracion.catalogos.empresaActions.updateEmpresaConfiguracion.type,
        updateEmpresaConfiguracion,
    );
}
