import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _EnvioOrdenes,
    _EnvioOrdenesState,
    _EnvioOrdenesRequest,
    _EnvioOrdenesSelection,
    _RequestOrdenesMultiplesEnvios,
} from 'models/administracion/catalogos/envioOrdenes';
import type {
    _AnalitoIdentifier,
    _OrdenesMultiples,
    _RequestOrdenesMultiples,
    _RequestOrdenesMultiplesByEnvios,
} from 'models/laboratorio/ordenesMultiples';
import type { _SchemaEnvioOrdenes } from 'pages/administracion/catalogos/envioOrdenes/schemaEnvioOrdenes';
import { findOrden } from 'src/utils/stateless/laboratorio/ordenesMultiplesHelpers';

const initialState: _EnvioOrdenesState = {
    loading: {
        guardar: false,
        desvalidar: false,
        cancelar: false,
        asistir: false,
        buscar: false,
    },
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    envioOrdenesCombo: null,
    orderColumns: [],
    orderColumnsOrdenes: [],
    responseDetalles: {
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
    responseEnvios: {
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
    filters: {
        folio: '',
        unidadMedicaId: 0,
        tipoOrdenId: 0,
        estudioId: 0,
        paciente: '',
        fechaCreoInicio: null,
        fechaCreoFin: null,
        page: 1,
        pageSize: 10,
    },
    updatedOrdenesMultiples: [],
    selectedAnalito: null,
    showPrintTagsModal: false,
};

export const envioOrdenesSlice = createSlice({
    initialState,
    name: 'envioOrdenes',
    reducers: {
        getCatalogDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setCatalogDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos.context = action.payload.context;
            state.dependenciasCatalogos.dependencies = action.payload.dependencies;
        },
        getCatalogDependenciesValidation: (
            _state,
            _action: PayloadAction<_CatalogValidationRequest>,
        ) => undefined,
        setCatalogDependenciesValidation: (
            state,
            action: PayloadAction<_CatalogValidationResponse>,
        ) => {
            state.dependenciasCatalogosValidation.context = action.payload.context;
            state.dependenciasCatalogosValidation.missingDependencies =
                action.payload.missingDependencies;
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
            const { id, visible } = action.payload;
            state.orderColumns = state.orderColumns.map((col) =>
                col.vistaColumnaId === id ? { ...col, visible } : col,
            );
        },
        setUpdatetOrderColumns: (_state, _payload: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,

        getOrderColumnsOrdenes: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumnsOrdenes: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumnsOrdenes = action.payload;
        },
        updateOrderColumnsVisibilityOrdenes: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumnsOrdenes = state.orderColumnsOrdenes.map((col) =>
                col.vistaColumnaId === id ? { ...col, visible } : col,
            );
        },
        setUpdatetOrderColumnsOrdenes: (_state, _payload: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,

        setEnvioOrdenesCombo: (state, action: PayloadAction<_CatalogEntry | null>) => {
            state.envioOrdenesCombo = action.payload;
        },
        getSearchEnvioOrdenes: (_state, _action: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchEnvioOrdenes: (state, action: PayloadAction<_ResponseApiData<_EnvioOrdenes>>) => {
            state.responseEnvios.data.results = action.payload.data.results;
            state.responseEnvios.data.info = action.payload.data.info;
            state.responseEnvios.metadata = action.payload.metadata;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.responseEnvios.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.responseEnvios.data.info.pageSize = action.payload;
        },
        addEnvioOrdenes: (_state, _action: PayloadAction<_SchemaEnvioOrdenes>) => undefined,
        updateEnvioOrdenes: (
            _state,
            _action: PayloadAction<{ id: number; data: _EnvioOrdenesRequest }>,
        ) => undefined,
        deleteEnvioOrdenes: (_state, _action: PayloadAction<number>) => undefined,

        // --- Acciones para órdenes ---
        setOrdenesFilters: (
            state,
            action: PayloadAction<Partial<_RequestOrdenesMultiplesEnvios>>,
        ) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        setCurrentPageOrdenes: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSizeOrdenes: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        getSearchOrdenes: (_state, _action: PayloadAction<_RequestOrdenesMultiplesEnvios>) =>
            undefined,
        setSearchOrdenes: (state, action: PayloadAction<_ResponseApiData<_OrdenesMultiples>>) => {
            state.response = action.payload;
        },
        toggleAll: (state, action: PayloadAction<{ checked: boolean }>) => {
            const { checked } = action.payload;

            state.response.data.results.forEach((orden) => {
                orden.checked = checked;
                orden.estudios.forEach((estudio) => {
                    estudio.checked = checked;
                    estudio.analito.forEach((a) => {
                        a.checked = checked;
                    });
                });
            });
            if (checked) {
                const allOrdenItems = state.response.data.results.map((orden) => ({
                    id: orden.ordenId,
                    ordenFk: orden.ordenId,
                }));

                const existingMap = new Map(
                    state.updatedOrdenesMultiples.map((item) => [item.ordenFk, item]),
                );

                allOrdenItems.forEach((item) => {
                    if (!existingMap.has(item.ordenFk)) {
                        existingMap.set(item.ordenFk, item);
                    }
                });

                state.updatedOrdenesMultiples = Array.from(existingMap.values());
            } else {
                state.updatedOrdenesMultiples = [];
            }
        },
        toggleOrden: (state, action: PayloadAction<{ ordenId: number }>) => {
            const { ordenId } = action.payload;
            const orden = findOrden(state.response.data.results, ordenId);
            if (!orden) return;

            orden.checked = !orden.checked;

            const existingIndex = state.updatedOrdenesMultiples.findIndex(
                (item) => item.ordenFk === ordenId,
            );

            if (existingIndex !== -1) {
                state.updatedOrdenesMultiples.splice(existingIndex, 1);
            } else {
                const itemToAdd = {
                    id: orden.ordenId,
                    ordenFk: orden.ordenId,
                };
                state.updatedOrdenesMultiples.push(itemToAdd);
            }
        },
        addOrdenesMultiplesToUpdate: (state, action: PayloadAction<_EnvioOrdenesSelection[]>) => {
            const newItems = action.payload.filter(
                (item) =>
                    !state.updatedOrdenesMultiples.some((existing) => existing.id === item.id),
            );
            state.updatedOrdenesMultiples.push(...newItems);
        },
        removeOrdenesMultiplesToUpdate: (state, action: PayloadAction<number[]>) => {
            state.updatedOrdenesMultiples = state.updatedOrdenesMultiples.filter(
                (item) => !action.payload.includes(item.id),
            );
        },
        setOrdenesMultiplesToUpdate: (state, action: PayloadAction<_EnvioOrdenesSelection[]>) => {
            state.updatedOrdenesMultiples = action.payload;
        },
        setSelectedAnalito: (
            state,
            action: PayloadAction<(_AnalitoIdentifier & { comentario: string }) | null>,
        ) => {
            state.selectedAnalito = action.payload;
        },
        setShowPrintTagsModal: (state, action: PayloadAction<boolean>) => {
            state.showPrintTagsModal = action.payload;
        },
        getSearchOrdenesDetalles: (
            _state,
            _action: PayloadAction<_RequestOrdenesMultiplesByEnvios>,
        ) => undefined,
        setSearchOrdenesDetalles: (
            state,
            action: PayloadAction<_ResponseApiData<_OrdenesMultiples>>,
        ) => {
            state.responseDetalles = action.payload;
        },
        setCurrentPageDetalles: (state, action: PayloadAction<number>) => {
            state.responseDetalles.data.info.currentPage = action.payload;
        },
        setPageSizeDetalles: (state, action: PayloadAction<number>) => {
            state.responseDetalles.data.info.pageSize = action.payload;
        },
        createAndSendOrden: (
            _state,
            _action: PayloadAction<{ unidadMedicaId: number; ordensToSend: _EnvioOrdenesSelection[] }>,
        ) => undefined,
    },
});

export const envioOrdenesActions = envioOrdenesSlice.actions;
