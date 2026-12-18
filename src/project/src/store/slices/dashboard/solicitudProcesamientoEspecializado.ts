import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _SolicitudProcesamientoCatalogos,
    _SolicitudProcesamientoCreateRequest,
    _SolicitudProcesamientoDetalleDeleteRequest,
    _SolicitudProcesamientoEspecializado,
    _SolicitudProcesamientoIniciarProcesoRequest,
    _SolicitudProcesamientoProcesarRequest,
    _SolicitudProcesamientoRechazarRequest,
    _SolicitudProcesamientoState,
    _SolicitudProcesamientoValidarRequest,
} from 'models/dashboard/solicitudProcesamientoEspecializado';

const initialState: _SolicitudProcesamientoState = {
    catalogos: {
        procedimientos: [],
        indicacionesIrradiacion: [],
        fragmentaciones: [],
        paquetesDisponibles: [],
        plasmasDisponibles: [],
    },
    listBySolicitud: [],
    loading: {
        catalogos: false,
        list: false,
        mutation: false,
    },
    lastCreated: false,
    lastDeleted: false,
};

export const solicitudProcesamientoEspecializadoSlice = createSlice({
    name: 'solicitudProcesamientoEspecializado',
    initialState,
    reducers: {
        getCatalogos: (state) => {
            state.loading.catalogos = true;
        },
        setCatalogos: (state, action: PayloadAction<_SolicitudProcesamientoCatalogos>) => {
            state.catalogos = action.payload;
            state.loading.catalogos = false;
        },
        setCatalogosFailed: (state) => {
            state.catalogos = initialState.catalogos;
            state.loading.catalogos = false;
        },
        getBySolicitud: (state, _action: PayloadAction<number>) => {
            state.listBySolicitud = [];
            state.loading.list = true;
        },
        setBySolicitud: (state, action: PayloadAction<_SolicitudProcesamientoEspecializado[]>) => {
            state.listBySolicitud = action.payload;
            state.loading.list = false;
        },
        setBySolicitudFailed: (state) => {
            state.listBySolicitud = [];
            state.loading.list = false;
        },
        create: (state, _action: PayloadAction<_SolicitudProcesamientoCreateRequest>) => {
            state.loading.mutation = true;
            state.lastCreated = false;
        },
        deleteDetalle: (
            state,
            _action: PayloadAction<_SolicitudProcesamientoDetalleDeleteRequest>,
        ) => {
            state.loading.mutation = true;
            state.lastDeleted = false;
        },
        validar: (state, _action: PayloadAction<_SolicitudProcesamientoValidarRequest>) => {
            state.loading.mutation = true;
        },
        rechazar: (state, _action: PayloadAction<_SolicitudProcesamientoRechazarRequest>) => {
            state.loading.mutation = true;
        },
        iniciarProceso: (
            state,
            _action: PayloadAction<_SolicitudProcesamientoIniciarProcesoRequest>,
        ) => {
            state.loading.mutation = true;
        },
        procesar: (state, _action: PayloadAction<_SolicitudProcesamientoProcesarRequest>) => {
            state.loading.mutation = true;
        },
        setCreated: (state) => {
            state.loading.mutation = false;
            state.lastCreated = true;
        },
        setDeleted: (state) => {
            state.loading.mutation = false;
            state.lastDeleted = true;
        },
        setMutationFailed: (state) => {
            state.loading.mutation = false;
        },
        clearMutation: (state) => {
            state.lastCreated = false;
            state.lastDeleted = false;
        },
    },
});

export const solicitudProcesamientoEspecializadoActions =
    solicitudProcesamientoEspecializadoSlice.actions;
