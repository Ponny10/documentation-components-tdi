import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _EnvioResultados,
    _EnvioResultadosState,
    _EnvioResultadosRequest,
    _EnvioResultadosSelection,
    _RequestOrdenesMultiplesResultadosEnvios,
} from 'models/administracion/catalogos/envioResultados';
import type {
    _AnalitoIdentifier,
    _OrdenesMultiples,
    _RequestOrdenesMultiples,
    _RequestOrdenesMultiplesByEnvios,
} from 'models/laboratorio/ordenesMultiples';
import type { _SchemaEnvioResultados } from 'pages/administracion/catalogos/envioResultados/schemaEnvioResultados';
import { findEstudio, findOrden } from 'src/utils/stateless/laboratorio/ordenesMultiplesHelpers';

const initialState: _EnvioResultadosState = {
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
    envioResultadosCombo: null,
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
        bolsaClave: '',
        bolsaClaveDesde: '',
        bolsaClaveHasta: '',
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
};

export const envioResultadosSlice = createSlice({
    initialState,
    name: 'envioResultados',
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
        setEnvioResultadosCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.envioResultadosCombo = action.payload;
        },
        getSearchEnvioResultados: (_state, _action: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchEnvioResultados: (
            state,
            action: PayloadAction<_ResponseApiData<_EnvioResultados>>,
        ) => {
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
        addEnvioResultados: (_state, _payload: PayloadAction<_EnvioResultadosRequest>) => undefined,
        updateEnvioResultados: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_SchemaEnvioResultados>>,
        ) => undefined,
        deleteEnvioResultados: (_state, _payload: PayloadAction<number>) => undefined,
        setOrdenesFilters: (
            state,
            action: PayloadAction<Partial<_RequestOrdenesMultiplesResultadosEnvios>>,
        ) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        setCurrentPageOrdenes: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSizeOrdenes: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        getSearchOrdenes: (
            _state,
            _action: PayloadAction<_RequestOrdenesMultiplesResultadosEnvios>,
        ) => undefined,
        setSearchOrdenes: (state, action: PayloadAction<_ResponseApiData<_OrdenesMultiples>>) => {
            state.response = action.payload;
        },
        toggleAll: (state, action: PayloadAction<{ checked: boolean }>) => {
            const { checked } = action.payload;

            state.response.data.results.forEach((orden) => {
                orden.estudios.forEach((estudio) => {
                    estudio.checked = checked;
                    estudio.analito.forEach((a) => {
                        a.checked = checked;
                    });
                });
                orden.checked = checked;
            });

            if (checked) {
                const currentEstudioIds = state.response.data.results.flatMap((o) =>
                    o.estudios.map((e) => e.ordenEstudioId),
                );
                const newItems = currentEstudioIds
                    .filter((eid) => !state.updatedOrdenesMultiples.some((item) => item.id === eid))
                    .map((eid) => ({ id: eid }));
                state.updatedOrdenesMultiples.push(...newItems);
            } else {
                state.updatedOrdenesMultiples = [];
            }
        },
        toggleOrden: (state, action: PayloadAction<{ ordenId: number }>) => {
            const { ordenId } = action.payload;
            const orden = findOrden(state.response.data.results, ordenId);
            if (!orden) return;

            const shouldCheck = !orden.estudios.every((e) => e.checked);
            orden.estudios.forEach((estudio) => {
                estudio.checked = shouldCheck;
                estudio.analito.forEach((a) => {
                    a.checked = shouldCheck;
                });
            });
            orden.checked = shouldCheck;

            if (shouldCheck) {
                const estudioIds = orden.estudios.map((e) => e.ordenEstudioId);
                const newItems = estudioIds
                    .filter((eid) => !state.updatedOrdenesMultiples.some((item) => item.id === eid))
                    .map((eid) => ({ id: eid }));
                state.updatedOrdenesMultiples.push(...newItems);
            } else {
                const estudioIds = new Set(orden.estudios.map((e) => e.ordenEstudioId));
                state.updatedOrdenesMultiples = state.updatedOrdenesMultiples.filter(
                    (item) => !estudioIds.has(item.id),
                );
            }
        },
        toggleEstudio: (state, action: PayloadAction<{ ordenId: number; estudioId: number }>) => {
            const { ordenId, estudioId } = action.payload;
            const estudio = findEstudio(state.response.data.results, ordenId, estudioId);
            if (!estudio) return;

            estudio.checked = !estudio.checked;
            estudio.analito.forEach((a) => {
                a.checked = estudio.checked;
            });

            const orden = findOrden(state.response.data.results, ordenId);
            if (orden) {
                orden.checked = orden.estudios.every((e) => e.checked);
            }

            const existingIndex = state.updatedOrdenesMultiples.findIndex(
                (item) => item.id === estudio.ordenEstudioId,
            );

            if (estudio.checked && existingIndex === -1) {
                state.updatedOrdenesMultiples.push({ id: estudio.ordenEstudioId });
            } else if (!estudio.checked && existingIndex !== -1) {
                state.updatedOrdenesMultiples.splice(existingIndex, 1);
            }
        },
        addOrdenesMultiplesToUpdate: (
            state,
            action: PayloadAction<_EnvioResultadosSelection[]>,
        ) => {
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
        setOrdenesMultiplesToUpdate: (
            state,
            action: PayloadAction<_EnvioResultadosSelection[]>,
        ) => {
            state.updatedOrdenesMultiples = action.payload;
        },
        getSearchResultadoDetalles: (
            _state,
            _action: PayloadAction<_RequestOrdenesMultiplesByEnvios>,
        ) => undefined,
        setSearchResultadoDetalles: (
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
        updateOrdenesResultados: (
            _state,
            _action: PayloadAction<{ ordensToSend: _EnvioResultadosSelection[] }>,
        ) => undefined,
    },
});

export const envioResultadosActions = envioResultadosSlice.actions;
