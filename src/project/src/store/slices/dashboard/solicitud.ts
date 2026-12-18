import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumns,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _SearchBolsa,
    _SearchBolsaResponse,
    _SolicitudCancelRequest,
    _SolicitudCatalogos,
    _SolicitudCreateRequest,
    _SolicitudEventosAdversosRequest,
    _SolicitudLoadingKey,
    _SolicitudImpresionLoading,
    _SolicitudMutation,
    _SolicitudPaciente,
    _SolicitudPacienteSearchRequest,
    _SolicitudRow,
    _SolicitudSearchRequest,
    _SolicitudState,
    _SolicitudTransfusion,
    _SolicitudTransfusionLocal,
    _SolicitudTransfusionRequest,
    _SolicitudTransfusionUnit,
    _TransfusionesRequest,
} from 'models/dashboard/solicitud';

const defaultOrderColumns: _OrderColumns[] = [
    { vistaColumnaId: 1, field: 'acciones', nombre: 'Acciones', visible: true, orden: 1 },
    { vistaColumnaId: 2, field: 'folio', nombre: 'Folio', visible: true, orden: 2 },
    { vistaColumnaId: 3, field: 'paciente', nombre: 'Paciente', visible: true, orden: 3 },
    {
        vistaColumnaId: 4,
        field: 'componentesSolicitados',
        nombre: 'Componentes',
        visible: true,
        orden: 4,
    },
    { vistaColumnaId: 5, field: 'estatus', nombre: 'Estatus', visible: true, orden: 5 },
    { vistaColumnaId: 6, field: 'gpoSang', nombre: 'Grupo', visible: true, orden: 6 },
    { vistaColumnaId: 7, field: 'servicio', nombre: 'Servicio', visible: true, orden: 7 },
    { vistaColumnaId: 8, field: 'medico', nombre: 'Medico', visible: true, orden: 8 },
    { vistaColumnaId: 9, field: 'diagnostico', nombre: 'Diagnostico', visible: true, orden: 9 },
];

const initialState: _SolicitudState = {
    impresionesEnProceso: {
        etiquetas: [],
        reporte: [],
        visualizacion: [],
        compatibilidad: [],
        cruzada: [],
    },
    dependenciasCatalogos: { context: '', dependencies: [] },
    dependenciasCatalogosValidation: { context: '', missingDependencies: [] },
    catalogos: { prioridades: [], estados: [], eventosAdversos: [] },
    diagnosticos: [],
    orderColumns: defaultOrderColumns,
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
    pacientes: {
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
    query: { page: 1, pageSize: 10, paciente: '', fechaInicio: '', fechaFin: '' },
    searchBolsa: null,
    transfusiones: [],
    transfusionesLocales: [],
    transfusionUnits: [],
    loading: {
        search: false,
        pacientes: false,
        searchBolsa: false,
        transfusiones: false,
        transfusionUnits: false,
        diagnosticos: false,
        ordenes: false,
        crear: false,
        cancelar: false,
        transfundir: false,
        eventosAdversos: false,
        guardarTransfusion: false,
    },
    lastMutation: null,
};

export const solicitudSlice = createSlice({
    name: 'solicitud',
    initialState,
    reducers: {
        imprimirEtiquetas: (_state, _action: PayloadAction<number>) => undefined,
        imprimirEtiquetasCompatibilidad: (_state, _action: PayloadAction<number>) => undefined,
        imprimirEtiquetasCruzada: (_state, _action: PayloadAction<number>) => undefined,
        imprimirReporte: (_state, _action: PayloadAction<number>) => undefined,
        visualizarReporte: (_state, _action: PayloadAction<number>) => undefined,
        setImpresionLoading: (state, { payload }: PayloadAction<_SolicitudImpresionLoading>) => {
            const { tipo, id, value } = payload;
            state.impresionesEnProceso[tipo] = state.impresionesEnProceso[tipo].filter(
                (pendingId) => pendingId !== id,
            );
            if (value) state.impresionesEnProceso[tipo].push(id);
        },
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
        getSolicitudCatalogos: () => undefined,
        setSolicitudCatalogos: (state, action: PayloadAction<_SolicitudCatalogos>) => {
            state.catalogos = action.payload;
        },
        search: (state, action: PayloadAction<_SolicitudSearchRequest>) => {
            state.query = action.payload;
        },
        setSearch: (state, action: PayloadAction<_ResponseApiData<_SolicitudRow>>) => {
            state.response = action.payload;
            state.response.data.info.pages = Math.max(action.payload.data.info.pages, 1);
        },
        setSearchFailed: (state) => {
            state.response.data.results = [];
        },
        searchPacientes: (_state, _action: PayloadAction<_SolicitudPacienteSearchRequest>) =>
            undefined,
        setPacientes: (state, action: PayloadAction<_ResponseApiData<_SolicitudPaciente>>) => {
            state.pacientes = action.payload;
            state.pacientes.data.info.pages = Math.max(action.payload.data.info.pages, 1);
        },
        setPacientesFailed: (state) => {
            state.pacientes.data.results = [];
        },
        getSearchBolsa: (state, _action: PayloadAction<_SearchBolsa>) => {
            state.searchBolsa = null;
        },
        setSearchBolsa: (state, action: PayloadAction<_SearchBolsaResponse | null>) => {
            state.searchBolsa = action.payload;
        },
        getTransfusiones: (state, _action: PayloadAction<number>) => {
            state.transfusiones = [];
        },
        setTransfusiones: (state, action: PayloadAction<_SolicitudTransfusion[]>) => {
            state.transfusiones = action.payload;
        },
        addTransfusion: (state, action: PayloadAction<_SolicitudTransfusion>) => {
            state.transfusiones = [...state.transfusiones, action.payload];
        },
        removeTransfusion: (state, action: PayloadAction<number | null>) => {
            state.transfusiones = state.transfusiones.filter(
                (transfusion) => transfusion.transfusionId !== action.payload,
            );
        },
        searchDiagnosticos: (_state, _action: PayloadAction<string>) => undefined,
        setDiagnosticos: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.diagnosticos = action.payload;
        },
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumns[]>) => {
            state.orderColumns = action.payload.length ? action.payload : defaultOrderColumns;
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
        updateOrderColumns: (state, action: PayloadAction<_OrderColumnsRequest[]>) => {
            state.orderColumns = state.orderColumns
                .map((column) => {
                    const update = action.payload.find(
                        ({ vistaColumnaId }) => vistaColumnaId === column.vistaColumnaId,
                    );
                    return update ? { ...column, ...update } : column;
                })
                .sort((a, b) => a.orden - b.orden);
        },
        saveOrderColumns: (state, action: PayloadAction<_OrderColumnsRequest[]>) => {
            state.orderColumns = state.orderColumns
                .map((column) => {
                    const update = action.payload.find(
                        ({ vistaColumnaId }) => vistaColumnaId === column.vistaColumnaId,
                    );
                    return update ? { ...column, ...update } : column;
                })
                .sort((a, b) => a.orden - b.orden);
        },
        getTransfusionUnits: (state, _action: PayloadAction<number>) => {
            state.transfusionUnits = [];
        },
        setTransfusionUnits: (state, action: PayloadAction<_SolicitudTransfusionUnit[]>) => {
            state.transfusionUnits = action.payload;
        },
        create: (state, _action: PayloadAction<_SolicitudCreateRequest>) => {
            state.lastMutation = null;
        },
        cancel: (state, _action: PayloadAction<_SolicitudCancelRequest>) => {
            state.lastMutation = null;
        },
        transfuse: (state, _action: PayloadAction<_SolicitudTransfusionRequest>) => {
            state.lastMutation = null;
        },
        saveEventosAdversos: (state, _action: PayloadAction<_SolicitudEventosAdversosRequest>) => {
            state.lastMutation = null;
        },
        guardarTransfusion: (state, _action: PayloadAction<_TransfusionesRequest>) => {
            state.lastMutation = null;
        },
        getOrdenesLaboratorio: (_state, _action: PayloadAction<_SolicitudRow>) => undefined,
        setMutationFinished: (state, action: PayloadAction<_SolicitudMutation>) => {
            state.lastMutation = action.payload;
        },
        clearMutation: (state) => {
            state.lastMutation = null;
        },
        addTransfusionLocal: (state, action: PayloadAction<_SolicitudTransfusionLocal>) => {
            state.transfusionesLocales.push(action.payload);
        },
        removeTransfusionLocal: (state, action: PayloadAction<string>) => {
            state.transfusionesLocales = state.transfusionesLocales.filter(
                (transfusion) => transfusion.localId !== action.payload,
            );
        },
        clearTransfusionesLocales: (state) => {
            state.transfusionesLocales = [];
        },
        setLoading: (
            state,
            action: PayloadAction<{ key: _SolicitudLoadingKey; value: boolean }>,
        ) => {
            state.loading[action.payload.key] = action.payload.value;
        },
    },
});

export const solicitudActions = solicitudSlice.actions;
