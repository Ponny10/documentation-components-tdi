import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _SearchTrazabilidadBolsaResponse,
    _TrazabilidadBolsasState,
    _TrazabilidadFragmentacion,
    _TrazabilidadRequest,
    _TrazabilidadTab,
    _TrazabilidadBiometria,
    _TrazabilidadBiologiaMolecular,
    _TrazabilidadSerologia,
    _TrazabilidadGrupoABO,
    _TrazabilidadPruebasCruzadasEritrocitos,
    _TrazabilidadComponente,
    _TrazabilidadTransfusion,
    _TrazabilidadSolicitudCompatibilidad,
    _TrazabilidadReservacion,
    _TrazabilidadMovimiento,
} from 'models/bancoDeSangre/trazabilidadBolsas';

const initialState: _TrazabilidadBolsasState = {
    tabActivo: 'Fragmentaciones',
    searchBolsaProps: null,
    predonador: null,
    loading: false,
    fragmentaciones: { response: null, loading: false },
    biometria: { response: null, loading: false },
    biologiaMolecular: { response: null, loading: false },
    serologia: { response: null, loading: false },
    grupoABO: { response: null, loading: false },
    pruebasCruzadasEritrocitos: { response: null, loading: false },
    componentes: { response: null, loading: false },
    transfusiones: { response: null, loading: false },
    solicitudesCompatibilidad: { response: null, loading: false },
    reservaciones: { response: null, loading: false },
    movimientos: { response: null, loading: false },
};

export const trazabilidadBolsasSlice = createSlice({
    name: 'trazabilidadBolsas',
    initialState,
    reducers: {
        searchBolsaProps: (
            state: _TrazabilidadBolsasState,
            action: PayloadAction<_TrazabilidadRequest>,
        ) => {
            state.searchBolsaProps = action.payload;
            state.loading = false;
            state.fragmentaciones.loading = false;
            state.biometria.loading = false;
            state.biologiaMolecular.loading = false;
            state.serologia.loading = false;
            state.grupoABO.loading = false;
            state.pruebasCruzadasEritrocitos.loading = false;
            state.componentes.loading = false;
            state.transfusiones.loading = false;
            state.solicitudesCompatibilidad.loading = false;
            state.reservaciones.loading = false;
            state.movimientos.loading = false;
        },
        buscarBolsa: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.loading = true;
        },
        setBuscarBolsa: (state, action: PayloadAction<_SearchTrazabilidadBolsaResponse>) => {
            state.predonador = action.payload;
            state.loading = false;
        },
        setTabActivo: (state, action: PayloadAction<_TrazabilidadTab>) => {
            state.tabActivo = action.payload;
            state.fragmentaciones.loading = false;
            state.biometria.loading = false;
            state.biologiaMolecular.loading = false;
            state.serologia.loading = false;
            state.grupoABO.loading = false;
            state.pruebasCruzadasEritrocitos.loading = false;
            state.componentes.loading = false;
            state.transfusiones.loading = false;
            state.solicitudesCompatibilidad.loading = false;
            state.reservaciones.loading = false;
            state.movimientos.loading = false;
        },
        buscarTab: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void state;
            void action;
        },
        resetState: (state) => {
            state.predonador = null;
            state.loading = false;
            state.fragmentaciones = { response: null, loading: false };
            state.biometria = { response: null, loading: false };
            state.biologiaMolecular = { response: null, loading: false };
            state.serologia = { response: null, loading: false };
            state.tabActivo = 'Fragmentaciones';
            state.grupoABO = { response: null, loading: false };
            state.pruebasCruzadasEritrocitos = { response: null, loading: false };
            state.componentes = { response: null, loading: false };
            state.transfusiones = { response: null, loading: false };
            state.solicitudesCompatibilidad = { response: null, loading: false };
            state.reservaciones = { response: null, loading: false };
            state.movimientos = { response: null, loading: false };
        },
        buscarFragmentaciones: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.fragmentaciones.loading = true;
        },
        setFragmentaciones: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadFragmentacion>>,
        ) => {
            state.fragmentaciones.response = action.payload;
            state.fragmentaciones.loading = false;
        },
        buscarBiologiaMolecular: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.biologiaMolecular.loading = true;
        },
        setBiologiaMolecular: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadBiologiaMolecular>>,
        ) => {
            state.biologiaMolecular.response = action.payload;
            state.biologiaMolecular.loading = false;
        },
        buscarBiologiaMolecularFailed: (state) => {
            state.biologiaMolecular = { response: null, loading: false };
        },
        buscarBiometria: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.biometria.loading = true;
        },
        setBiometria: (state, action: PayloadAction<_ResponseApiData<_TrazabilidadBiometria>>) => {
            state.biometria.response = action.payload;
            state.biometria.loading = false;
        },
        buscarBiometriaFailed: (state) => {
            state.biometria = { response: null, loading: false };
        },
        buscarSerologia: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.serologia.loading = true;
        },
        setSerologia: (state, action: PayloadAction<_ResponseApiData<_TrazabilidadSerologia>>) => {
            state.serologia.response = action.payload;
            state.serologia.loading = false;
        },
        buscarSerologiaFailed: (state) => {
            state.serologia = { response: null, loading: false };
        },
        buscarGrupoABO: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.grupoABO.loading = true;
        },
        setGrupoABO: (state, action: PayloadAction<_ResponseApiData<_TrazabilidadGrupoABO>>) => {
            state.grupoABO.response = action.payload;
            state.grupoABO.loading = false;
        },
        buscarGrupoABOFailed: (state) => {
            state.grupoABO = { response: null, loading: false };
        },
        buscarPruebasCruzadasEritrocitos: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.pruebasCruzadasEritrocitos.loading = true;
        },
        setPruebasCruzadasEritrocitos: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadPruebasCruzadasEritrocitos>>,
        ) => {
            state.pruebasCruzadasEritrocitos.response = action.payload;
            state.pruebasCruzadasEritrocitos.loading = false;
        },
        buscarPruebasCruzadasEritrocitosFailed: (state) => {
            state.pruebasCruzadasEritrocitos = { response: null, loading: false };
        },
        buscarComponentes: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.componentes.loading = true;
        },
        setComponentes: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadComponente>>,
        ) => {
            state.componentes.response = action.payload;
            state.componentes.loading = false;
        },
        buscarComponentesFailed: (state) => {
            state.componentes = { response: null, loading: false };
        },
        buscarTransfusiones: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.transfusiones.loading = true;
        },
        setTransfusiones: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadTransfusion>>,
        ) => {
            state.transfusiones.response = action.payload;
            state.transfusiones.loading = false;
        },
        buscarTransfusionesFailed: (state) => {
            state.transfusiones = { response: null, loading: false };
        },
        buscarSolicitudesCompatibilidad: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.solicitudesCompatibilidad.loading = true;
        },
        setSolicitudesCompatibilidad: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadSolicitudCompatibilidad>>,
        ) => {
            state.solicitudesCompatibilidad.response = action.payload;
            state.solicitudesCompatibilidad.loading = false;
        },
        buscarSolicitudesCompatibilidadFailed: (state) => {
            state.solicitudesCompatibilidad = { response: null, loading: false };
        },
        buscarReservaciones: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.reservaciones.loading = true;
        },
        setReservaciones: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadReservacion>>,
        ) => {
            state.reservaciones.response = action.payload;
            state.reservaciones.loading = false;
        },
        buscarReservacionesFailed: (state) => {
            state.reservaciones = { response: null, loading: false };
        },
        buscarMovimientos: (state, action: PayloadAction<_TrazabilidadRequest>) => {
            void action;
            state.movimientos.loading = true;
        },
        setMovimientos: (
            state,
            action: PayloadAction<_ResponseApiData<_TrazabilidadMovimiento>>,
        ) => {
            state.movimientos.response = action.payload;
            state.movimientos.loading = false;
        },
        buscarMovimientosFailed: (state) => {
            state.movimientos = { response: null, loading: false };
        },
    },
});

export const trazabilidadBolsasActions = trazabilidadBolsasSlice.actions;
