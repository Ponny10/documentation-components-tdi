import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _GuardarIngresoExternoEncabezado,
    _GuardarIngresoExternoRequest,
    _IngresoExternoComponentesRequest,
    _IngresoExternoComponentesResponse,
    _IngresoExternoLoadingKey,
    _IngresoExternoPaciente,
    _IngresoExternoSaveRequest,
    _IngresoExternoSearchRequest,
    _IngresoExternoSearchResponse,
    _IngresoExternoVisualizar,
    _IngresosExternosState,
} from 'models/bancoDeSangre/ingresosExternos';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _IngresosExternosState = {
    catalogos: null,
    dependenciasCatalogos: { context: '', dependencies: [] },
    dependenciasCatalogosValidation: { context: '', missingDependencies: [] },
    lastMutation: null,
    loading: {
        catalogos: false,
        componentes: false,
        guardar: false,
        mutation: false,
        search: false,
        visualizar: false,
    },
    ingresoExternoManual: {
        nombreEnvia: '',
        unidadMedicaOrigenFk: 0,
        comentarios: '',
        detalles: [],
    },
    ingresoExternoVisualizar: null,
    orderColumns: [],
    pacienteSeleccionado: null,
    query: { busqueda: '', page: 1, pageSize: 10 },
    response: {
        data: {
            info: {
                count: 0,
                pages: 1,
                currentPage: 1,
                pageSize: 10,
                next: '',
                prev: '',
            },
            results: [],
        },
        metadata: { vista: { id: 0, nombre: '' } },
    },
    responseComponentes: {
        componentes: [],
    },
};

export const ingresosExternosSlice = createSlice({
    initialState,
    name: 'ingresosExternos',
    reducers: {
        getCatalogDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setCatalogDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos = action.payload;
        },
        getCatalogDependenciesValidation: (
            _state,
            _action: PayloadAction<_CatalogValidationRequest>,
        ) => undefined,
        setCatalogDependenciesValidation: (
            state,
            action: PayloadAction<_CatalogValidationResponse>,
        ) => {
            state.dependenciasCatalogosValidation = action.payload;
        },
        getCatalogs: (_state, _action: PayloadAction<_CatalogValidationRequest>) => undefined,
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            state.orderColumns = state.orderColumns.map((column) =>
                column.vistaColumnaId === action.payload.id
                    ? { ...column, visible: action.payload.visible }
                    : column,
            );
        },
        setUpdatetOrderColumns: (_state, _action: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        /* getFormCatalogos: (state) => {
            state.loading.catalogos = true;
        },
        setFormCatalogos: (state, action: PayloadAction<_IngresoExternoCatalogos>) => {
            state.catalogos = action.payload;
            state.loading.catalogos = false;
        }, */
        setFormCatalogosFailed: (state) => {
            state.loading.catalogos = false;
        },
        getComponentes: (state, _action: PayloadAction<_IngresoExternoComponentesRequest>) => {
            state.loading.componentes = true;
        },
        setComponentes: (state, action: PayloadAction<_IngresoExternoComponentesResponse>) => {
            state.responseComponentes = action.payload;
            state.loading.componentes = false;
        },
        setComponentesFailed: (state) => {
            state.responseComponentes = { componentes: [] };
            state.loading.componentes = false;
        },
        getIngresoExternoVisualizar: (state, _action: PayloadAction<number>) => {
            state.ingresoExternoVisualizar = null;
            state.loading.visualizar = true;
        },
        setIngresoExternoVisualizar: (state, action: PayloadAction<_IngresoExternoVisualizar>) => {
            state.ingresoExternoVisualizar = action.payload;
            state.loading.visualizar = false;
        },
        setIngresoExternoVisualizarFailed: (state) => {
            state.ingresoExternoVisualizar = null;
            state.loading.visualizar = false;
        },
        clearIngresoExternoVisualizar: (state) => {
            state.ingresoExternoVisualizar = null;
            state.loading.visualizar = false;
        },
        setPaciente: (state, action: PayloadAction<_IngresoExternoPaciente | null>) => {
            state.pacienteSeleccionado = action.payload;
        },
        agregarIngresoExterno: (state, action: PayloadAction<_GuardarIngresoExternoRequest>) => {
            state.ingresoExternoManual = {
                ...action.payload,
                detalles: [...state.ingresoExternoManual.detalles, ...action.payload.detalles],
            };
        },
        actualizarIngresoExternoEncabezado: (
            state,
            action: PayloadAction<_GuardarIngresoExternoEncabezado>,
        ) => {
            state.ingresoExternoManual = {
                ...state.ingresoExternoManual,
                ...action.payload,
            };
        },
        eliminarDetalleIngresoExterno: (state, action: PayloadAction<number>) => {
            state.ingresoExternoManual.detalles = state.ingresoExternoManual.detalles.filter(
                (_, index) => index !== action.payload,
            );
        },
        guardarIngresoExterno: (state, _action: PayloadAction<_GuardarIngresoExternoRequest>) => {
            state.lastMutation = null; // ya no toca loading.mutation
        },
        setLoading: (
            state,
            action: PayloadAction<{ key: _IngresoExternoLoadingKey; value: boolean }>,
        ) => {
            state.loading[action.payload.key] = action.payload.value;
        },
        clearIngresoExternoManual: (state) => {
            state.ingresoExternoManual = initialState.ingresoExternoManual;
            state.pacienteSeleccionado = initialState.pacienteSeleccionado;
            state.responseComponentes = initialState.responseComponentes;
            state.loading.componentes = false;
        },
        search: (state, action: PayloadAction<_IngresoExternoSearchRequest>) => {
            state.loading.search = true;
            state.query = action.payload;
        },
        setSearch: (state, action: PayloadAction<_IngresoExternoSearchResponse>) => {
            state.response = action.payload;
            state.response.data.info.pages = Math.max(action.payload.data.info.pages, 1);
            state.loading.search = false;
        },
        setSearchFailed: (state) => {
            state.response.data.results = [];
            state.loading.search = false;
        },
        save: (state, _action: PayloadAction<_IngresoExternoSaveRequest>) => {
            state.lastMutation = null;
            state.loading.mutation = true;
        },
        setMutationSuccess: (state, action: PayloadAction<'crear' | 'actualizar'>) => {
            state.lastMutation = action.payload;
            state.loading.mutation = false;
        },
        setMutationFailed: (state) => {
            state.loading.mutation = false;
        },
        clearMutation: (state) => {
            state.lastMutation = null;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
            state.response.data.info.currentPage = 1;
        },
    },
});

export const ingresosExternosActions = ingresosExternosSlice.actions;
