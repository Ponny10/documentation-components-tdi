import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _AlmacenBolsa,
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
} from 'models/bancoDeSangre/almacenBolsas';
import type {
    _DeleteEgresoExternoRequest,
    _EgresoExternoRequest,
    _EgresoExternoResponse,
    _EgresoExternoBolsasState,
    _EgresoExternoSearch,
    _EgresoExternoState,
} from 'models/bancoDeSangre/egresosExternos';

const initialState: _EgresoExternoState = {
    catalogos: null,
    dependenciasCatalogos: { context: '', dependencies: [] },
    dependenciasCatalogosValidation: { context: '', missingDependencies: [] },
    loadingEgresosExternos: false,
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
    createSuccess: false,
    selectedEgreso: null,
    loadingEgreso: false,
    bolsas: {
        response: {
            data: {
                info: { count: 0, pages: 1, currentPage: 1, pageSize: 10, next: '', prev: '' },
                results: [],
            },
            metadata: { vista: { id: 0, nombre: 'AlmacenFragmentaciones' } },
        },
        loading: false,
        selectedBags: [],
    } satisfies _EgresoExternoBolsasState,
};

export const egresosExternosSlice = createSlice({
    initialState,
    name: 'egresosExternos',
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
        getEgresosExternosSearch: (state, action: PayloadAction<_EgresoExternoSearch>) => {
            void state;
            void action;
        },
        deleteEgresoExterno: (state, action: PayloadAction<_DeleteEgresoExternoRequest>) => {
            void state;
            void action;
        },
        createEgresoExterno: (state, action: PayloadAction<_EgresoExternoRequest>) => {
            void state;
            void action;
        },
        getEgresoExternoByClave: (state, _action: PayloadAction<string>) => {
            state.selectedEgreso = null;
            state.loadingEgreso = true;
        },
        setEgresoExternoByClave: (state, action: PayloadAction<_EgresoExternoResponse | null>) => {
            state.selectedEgreso = action.payload;
            state.loadingEgreso = false;
        },
        setCreateSuccess: (state, action: PayloadAction<boolean>) => {
            state.createSuccess = action.payload;
        },
        searchBolsas: (state, _action: PayloadAction<_AlmacenBolsaSearchParams>) => {
            state.bolsas.loading = true;
        },
        setSearchBolsas: (state, action: PayloadAction<_AlmacenBolsaSearchResponse>) => {
            state.bolsas.response = action.payload;
            state.bolsas.loading = false;
        },
        setSearchBolsasLoading: (state, action: PayloadAction<boolean>) => {
            state.bolsas.loading = action.payload;
        },
        setSelectedBags: (state, action: PayloadAction<_AlmacenBolsa[]>) => {
            state.bolsas.selectedBags = action.payload.map((bag) => {
                const id = bag.fragmentacionId ?? bag.referenciaId;
                const existing = state.bolsas.selectedBags.find(
                    (selected) => (selected.fragmentacionId ?? selected.referenciaId) === id,
                );
                return { ...bag, temperatura: existing?.temperatura ?? '' };
            });
        },
        updateSelectedBagTemperature: (
            state,
            action: PayloadAction<{ id: number; temperatura: number | '' }>,
        ) => {
            const { temperatura } = action.payload;
            if (
                typeof temperatura === 'number' &&
                (!Number.isFinite(temperatura) || temperatura < 0)
            ) {
                return;
            }
            state.bolsas.selectedBags = state.bolsas.selectedBags.map((bag) =>
                (bag.fragmentacionId ?? bag.referenciaId) === action.payload.id
                    ? { ...bag, temperatura: action.payload.temperatura }
                    : bag,
            );
        },
        removeSelectedBag: (state, action: PayloadAction<number>) => {
            state.bolsas.selectedBags = state.bolsas.selectedBags.filter(
                (bag) => (bag.fragmentacionId ?? bag.referenciaId) !== action.payload,
            );
        },
        clearSelectedBags: (state) => {
            state.bolsas.selectedBags = [];
        },
        setEgresosExternosSearch: (
            state,
            action: PayloadAction<_ResponseApiData<_EgresoExternoResponse>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        getOrderColumns: (state, action: PayloadAction<number>) => {
            void state;
            void action;
        },
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
        },
        setUpdatetOrderColumns: (state, action: PayloadAction<_OrderColumnsRequest[]>) => {
            void state;
            void action;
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
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
            state.response.data.info.currentPage = 1;
        },
        printComprobante: (state, action: PayloadAction<number>) => {
            void state;
            void action;
        },
        viewComprobante: (state, action: PayloadAction<number>) => {
            void state;
            void action;
        },
    },
});

export const egresosExternosActions = egresosExternosSlice.actions;
