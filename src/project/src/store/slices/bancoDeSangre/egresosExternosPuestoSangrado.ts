import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _EgresoExternoPuestoSangrado,
    _EgresoExternoPuestoSangradoCreateRequest,
    _EgresoExternoPuestoSangradoSearchRequest,
    _EgresoExternoPuestoSangradoState,
    _EgresoExternoPuestoSangradoUnidadDisponible,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';

const initialState: _EgresoExternoPuestoSangradoState = {
    availableUnits: [],
    combos: {
        unidadMedica: [],
        motivoSalida: [],
    },
    scannedUnit: null,
    scannedUnitAt: null,
    savedEgresoId: null,
    selected: null,
    savedAt: null,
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
        metadata: {
            vista: {
                id: 0,
                nombre: '',
            },
        },
    },
};

export const egresosExternosPuestoSangradoSlice = createSlice({
    initialState,
    name: 'egresosExternosPuestoSangrado',
    reducers: {
        getSearch: (
            _state,
            _action: PayloadAction<_EgresoExternoPuestoSangradoSearchRequest>,
        ) => undefined,
        setSearch: (
            state,
            action: PayloadAction<_ResponseApiData<_EgresoExternoPuestoSangrado>>,
        ) => {
            state.response = action.payload;
        },
        getById: (_state, _action: PayloadAction<number>) => undefined,
        setSelected: (state, action: PayloadAction<_EgresoExternoPuestoSangrado | null>) => {
            state.selected = action.payload;
        },
        getAvailableUnits: () => undefined,
        setAvailableUnits: (
            state,
            action: PayloadAction<_EgresoExternoPuestoSangradoUnidadDisponible[]>,
        ) => {
            state.availableUnits = action.payload;
        },
        scanAvailableUnit: (_state, _action: PayloadAction<string>) => undefined,
        setScannedUnit: (
            state,
            action: PayloadAction<_EgresoExternoPuestoSangradoUnidadDisponible | null>,
        ) => {
            state.scannedUnit = action.payload;
            state.scannedUnitAt = Date.now();
        },
        getCombos: () => undefined,
        setCombos: (
            state,
            action: PayloadAction<{
                unidadMedica: _ItemCatalog[];
                motivoSalida?: _ItemCatalog[];
            }>,
        ) => {
            state.combos = { ...state.combos, ...action.payload };
        },
        getMotivosSalida: () => undefined,
        setMotivosSalida: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.combos.motivoSalida = action.payload;
        },
        create: (_state, _action: PayloadAction<_EgresoExternoPuestoSangradoCreateRequest>) =>
            undefined,
        setSaved: (state, action: PayloadAction<number | null>) => {
            state.savedAt = Date.now();
            state.savedEgresoId = action.payload;
        },
        clearSavedEgresoId: (state) => {
            state.savedEgresoId = null;
        },
        printComprobante: (_state, _action: PayloadAction<number>) => undefined,
        viewComprobante: (_state, _action: PayloadAction<number>) => undefined,
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
    },
});

export const egresosExternosPuestoSangradoActions =
    egresosExternosPuestoSangradoSlice.actions;
