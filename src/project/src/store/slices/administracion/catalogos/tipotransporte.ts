import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _TipoTransporte,
    _TipoTransporteState,
} from 'models/administracion/catalogos/tipoTransporte';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaTipoTransporte } from 'pages/administracion/catalogos/tipoTransporte/schemaTipoTransporte';

const initialState: _TipoTransporteState = {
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
    tipoTransporteCombo: null,
};

export const tipoTransporteSlice = createSlice({
    initialState,
    name: 'tipotransporte',
    reducers: {
        getSearchTipoTransporte: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchTipoTransporte: (
            state,
            action: PayloadAction<_ResponseApiData<_TipoTransporte>>,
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
        addTipoTransporte: (_state, _action: PayloadAction<_SchemaTipoTransporte>) => undefined,
        updateTipoTransporte: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaTipoTransporte>>,
        ) => undefined,
        deleteTipoTransporte: (_state, _action: PayloadAction<number>) => undefined,
        setTipoTransporteCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tipoTransporteCombo = action.payload;
        },
    },
});

export const tipoTransporteActions = tipoTransporteSlice.actions;
