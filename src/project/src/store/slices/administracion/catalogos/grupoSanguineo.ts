import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type {
    _GrupoSanguineo,
    _GrupoSanguineoState,
} from 'models/administracion/catalogos/grupoSanguineo';
import type { _SchemaGrupoSanguineo } from 'pages/administracion/catalogos/grupoSanguineo/schemaGrupoSanguineo';

const initialState: _GrupoSanguineoState = {
    grupoSanguineoCombo: null,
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

export const grupoSanguineoSlice = createSlice({
    initialState,
    name: 'grupoSanguineo',
    reducers: {
        getSearchGrupoSanguineo: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchGrupoSanguineo: (
            state,
            action: PayloadAction<_ResponseApiData<_GrupoSanguineo>>,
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
        setGrupoSanguineoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.grupoSanguineoCombo = action.payload;
        },
        addGrupoSanguineo: (_state, _action: PayloadAction<_SchemaGrupoSanguineo>) => undefined,
        updateGrupoSanguineo: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaGrupoSanguineo>>,
        ) => undefined,
        deleteGrupoSanguineo: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const grupoSanguineoActions = grupoSanguineoSlice.actions;
