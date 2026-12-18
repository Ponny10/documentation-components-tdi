import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _DevolucionComponente,
    _DevolucionComponenteFragmentacion,
    _DevolucionComponentesCreateFragmentacionesRequest,
    _DevolucionComponentesDevolucionesResponse,
    _DevolucionComponenteState,
} from 'models/bancoDeSangre/devolucionComponentes';
import type { _SchemaDevolucionComponentes } from 'pages/bancoDeSangre/devolucionComponentes/schemaDevolucionComponentes';

const initialState: _DevolucionComponenteState = {
    orderColumns: [],
    response: {
        data: {
            info: {
                count: 0,
                pages: 0,
                currentPage: 1,
                pageSize: 10,
                next: '',
                prev: '',
            },
            results: [],
        },
        metadata: {
            vista: {
                id: 0,
                nombre: '',
            },
        },
    },
    fragmentosSeleccionados: [],
    devolucionSeleccionada: null,
    loading: {
        search: false,
        create: false,
        detail: false,
    },
};

export const devolucionComponenteSlice = createSlice({
    initialState,
    name: 'devolucionComponente',
    reducers: {
        getSearchDevolucionComponente: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchDevolucionComponente: (
            state,
            action: PayloadAction<_ResponseApiData<_DevolucionComponente>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        getOrderColumns: (_state, _payload: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        updateOrderColumnsVisibility: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumns = state.orderColumns.map((col) =>
                col.vistaColumnaId === id ? { ...col, visible } : col,
            );
        },
        setUpdatetOrderColumns: (_state, _payload: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addDevolucionComponentes: (_state, _payload: PayloadAction<_SchemaDevolucionComponentes>) =>
            undefined,
        updateDevolucionComponentes: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_SchemaDevolucionComponentes>>,
        ) => undefined,
        deleteDevolucionComponentes: (_state, _payload: PayloadAction<number>) => undefined,
        agregarFragmentosSeleccionados: (
            state,
            action: PayloadAction<_DevolucionComponenteFragmentacion[]>,
        ) => {
            const existentes = new Set(state.fragmentosSeleccionados.map((f) => f.fragmentacionId));
            state.fragmentosSeleccionados.push(
                ...action.payload.filter((f) => !existentes.has(f.fragmentacionId)),
            );
        },
        quitarFragmentoSeleccionado: (state, action: PayloadAction<number>) => {
            state.fragmentosSeleccionados = state.fragmentosSeleccionados.filter(
                (f) => f.fragmentacionId !== action.payload,
            );
        },
        limpiarFragmentosSeleccionados: (state) => {
            state.fragmentosSeleccionados = [];
        },
        createFragmentacionesDevolucionComponentes: (
            _state,
            _payload: PayloadAction<
                _DevolucionComponentesCreateFragmentacionesRequest & { onSuccess?: () => void }
            >,
        ) => undefined,
        getDevolucionById: (_state, _payload: PayloadAction<number>) => undefined,
        setDevolucionSeleccionada: (
            state,
            action: PayloadAction<_DevolucionComponentesDevolucionesResponse>,
        ) => {
            state.devolucionSeleccionada = action.payload;
        },
        limpiarDevolucionSeleccionada: (state) => {
            state.devolucionSeleccionada = null;
        },
        setLoading: (
            state,
            action: PayloadAction<{
                key: keyof _DevolucionComponenteState['loading'];
                value: boolean;
            }>,
        ) => {
            state.loading[action.payload.key] = action.payload.value;
        },
    },
});

export const devolucionComponentesActions = devolucionComponenteSlice.actions;
