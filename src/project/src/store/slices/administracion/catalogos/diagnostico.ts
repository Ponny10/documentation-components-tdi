import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _Diagnostico,
    _DiagnosticoComboResponse,
    _DiagnosticoComboSearch,
    _DiagnosticoState,
} from 'models/administracion/catalogos/diagnostico';
import type { _SchemaDiagnostico } from 'pages/administracion/catalogos/diagnostico/schemaDiagnostico';

const initialState: _DiagnosticoState = {
    diagnosticoCombo: null,
    diagnosticoComboSearch: {
        page: 1,
        pageSize: 1000,
        busqueda: '',
    },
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

export const diagnosticoSlice = createSlice({
    initialState,
    name: 'diagnostico',
    reducers: {
        getSearchDiagnostico: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchDiagnostico: (state, action: PayloadAction<_ResponseApiData<_Diagnostico>>) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results;
            state.response.metadata = action.payload.metadata;
        },
        getSearchDiagnosticoCombo: (state, action: PayloadAction<_DiagnosticoComboSearch>) => {
            state.diagnosticoComboSearch = action.payload;
        },
        setSearchDiagnosticoCombo: (state, action: PayloadAction<_DiagnosticoComboResponse>) => {
            state.diagnosticoCombo =
                state.diagnosticoComboSearch.page === 1 || !state.diagnosticoCombo
                    ? action.payload
                    : {
                          ...action.payload,
                          results: [...state.diagnosticoCombo.results, ...action.payload.results],
                      };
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
        addDiagnostico: (_state, _action: PayloadAction<_SchemaDiagnostico>) => undefined,
        updateDiagnostico: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaDiagnostico>>,
        ) => undefined,
        deleteDiagnostico: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const diagnosticoActions = diagnosticoSlice.actions;
