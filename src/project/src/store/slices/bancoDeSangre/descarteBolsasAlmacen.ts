import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _DescarteBolsaSeleccion,
    _DescarteBolsasAlmacenState,
} from 'models/bancoDeSangre/descartesBolsas';
import type {
    _AlmacenBolsaSearchParams,
    _AlmacenBolsaSearchResponse,
} from 'models/bancoDeSangre/almacenBolsas';

const initialState: _DescarteBolsasAlmacenState = {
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
        metadata: { vista: { id: 0, nombre: 'AlmacenFragmentaciones' } },
    },
    loading: false,
    error: null,
    params: null,
    dependenciasCatalogos: { context: '', dependencies: [] },
    dependenciasCatalogosValidation: { context: '', missingDependencies: [] },
    motivoSalidaCombo: [],
    seleccionTemporal: [],
};

export const descarteBolsasAlmacenSlice = createSlice({
    name: 'descarteBolsasAlmacen',
    initialState,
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
        search: (state, action: PayloadAction<_AlmacenBolsaSearchParams>) => {
            state.loading = true;
            state.error = null;
            state.params = action.payload;
            state.response.data.results = [];
        },
        setSearch: (state, action: PayloadAction<_AlmacenBolsaSearchResponse>) => {
            state.response = action.payload;
            state.loading = false;
            state.error = null;
        },
        searchFailed: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
            state.response.data.results = [];
        },
        getMotivosSalida: (_state) => undefined,
        setMotivosSalida: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.motivoSalidaCombo = action.payload;
        },
        setSeleccionTemporal: (state, action: PayloadAction<_DescarteBolsaSeleccion[]>) => {
            state.seleccionTemporal = action.payload;
        },
        clearSeleccionTemporal: (state) => {
            state.seleccionTemporal = [];
        },
        removeSeleccionTemporal: (state, action: PayloadAction<number>) => {
            state.seleccionTemporal = state.seleccionTemporal.filter(
                (item) => item.fragmentacionId !== action.payload,
            );
        },
    },
});

export const descarteBolsasAlmacenActions = descarteBolsasAlmacenSlice.actions;
