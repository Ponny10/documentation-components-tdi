import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _GrupoResultadoReferencia,
    _GrupoResultadoReferenciaState,
} from 'models/administracion/catalogos/grupoResultadoReferencias';
import type { _SchemaGrupoResultadoReferencias } from 'pages/administracion/catalogos/grupoResultadoReferencia/schemaGrupoResultadoReferencias';

const initialState: _GrupoResultadoReferenciaState = {
    grupoResultadoReferenciasCombo: null,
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

export const grupoResultadoReferenciasSlice = createSlice({
    initialState,
    name: 'grupoResultadoReferencia',
    reducers: {
        getSearchGrupoResultadoReferencias: (
            _state,
            _payload: PayloadAction<_RequestParamsSearch>,
        ) => undefined,
        setSearchGrupoResultadoReferencias: (
            state,
            action: PayloadAction<_ResponseApiData<_GrupoResultadoReferencia>>,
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
        setGrupoResultadoReferenciasCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.grupoResultadoReferenciasCombo = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addGrupoResultadoReferencias: (
            _state,
            _action: PayloadAction<_SchemaGrupoResultadoReferencias>,
        ) => undefined,
        updateGrupoResultadoReferencias: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaGrupoResultadoReferencias>>,
        ) => undefined,
        deleteGrupoResultadoReferencias: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const grupoResultadoReferenciasActions = grupoResultadoReferenciasSlice.actions;
