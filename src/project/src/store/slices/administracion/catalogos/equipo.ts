import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _EquipoLIS,
    _EquipoState,
    _MantenimientoEquipoLIS,
    _MantenimientosEquipoLISState,
    _OperacionMantenimientoEquipoLIS,
} from 'models/administracion/catalogos/equipoLIS';
import type { _SchemaEquipo } from 'pages/administracion/catalogos/equipo/schemaEquipo';
import { logActions } from 'store/slices/auth/logSlice';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _EquipoState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    equipoLISCombo: null,
    loading: false,
    manualPdfDeleted: false,
    mantenimientosPorEquipo: {},
    proximosMantenimientos: { registros: [], estado: 'cargando' },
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
};

export const equipoSlice = createSlice({
    initialState,
    name: 'equipos',
    reducers: {
        setComboEquipoLIS: (state, action: PayloadAction<_CatalogEntry>) => {
            state.equipoLISCombo = action.payload;
        },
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
        getCatalogs: (_state, _payload: PayloadAction<_CatalogValidationRequest>) => undefined,
        getSearchEquipos: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchEquipos: (state, action: PayloadAction<_ResponseApiData<_EquipoLIS>>) => {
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
        addEquipo: (state, action: PayloadAction<_SchemaEquipo>) => {
            state.loading = true;
        },
        updateEquipo: (state, action: PayloadAction<_UpdateRequestCatalog<_SchemaEquipo>>) => {
            state.loading = true;
        },
        deleteEquipo: (_state, _action: PayloadAction<number>) => undefined,
        abrirMantenimientosEquipo: (_state, _action: PayloadAction<number>) => undefined,
        viewManualPdf: (_state, _action: PayloadAction<number>) => undefined,
        deleteManualPdf: (state, _action: PayloadAction<number>) => {
            state.manualPdfDeleted = false;
        },
        setManualPdfDeleted: (state, action: PayloadAction<boolean>) => {
            state.manualPdfDeleted = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },
        consultarProximosMantenimientos: (state) => {
            state.proximosMantenimientos.estado = 'cargando';
        },
        setProximosMantenimientos: (state, { payload }: PayloadAction<_MantenimientoEquipoLIS[] | null>) => {
            state.proximosMantenimientos = {
                registros: payload ?? [],
                estado: payload ? 'listo' : 'error',
            };
        },
        operarMantenimientos: (_state, _action: PayloadAction<_OperacionMantenimientoEquipoLIS>) =>
            undefined,
        actualizarMantenimientos: (
            state,
            {
                payload,
            }: PayloadAction<{
                equipoLISFk: number;
                cambios: Partial<_MantenimientosEquipoLISState>;
            }>,
        ) => {
            const { equipoLISFk, cambios } = payload;
            state.mantenimientosPorEquipo[equipoLISFk] = {
                ocupado: false,
                errorConsulta: false,
                altas: 0,
                ...state.mantenimientosPorEquipo[equipoLISFk],
                ...cambios,
            };
        },
    },
    extraReducers: (builder) => {
        builder.addCase(logActions.resetSession, (state) => {
            state.proximosMantenimientos = initialState.proximosMantenimientos;
        });
    },
});

export const equipoActions = equipoSlice.actions;
