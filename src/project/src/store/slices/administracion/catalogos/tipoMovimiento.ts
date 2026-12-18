import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _TipoMovimiento,
    _TipoMovimientoState,
} from 'models/administracion/catalogos/tipoMovimiento';
import type { _SchemaTipoMovimiento } from 'pages/administracion/catalogos/tipoMovimiento/schemaTipoMovimiento';

const initialState: _TipoMovimientoState = {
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
    tiposMovimientosCombo: null,
};

export const tipoMovimientoSlice = createSlice({
    initialState,
    name: 'tipoMovimiento',
    reducers: {
        getSearchTipoMovimiento: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchTipoMovimiento: (
            state,
            action: PayloadAction<_ResponseApiData<_TipoMovimiento>>,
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
        addTipoMovimiento: (_state, _payload: PayloadAction<_SchemaTipoMovimiento>) => undefined,
        updateTipoMovimiento: (
            _state,
            _payload: PayloadAction<_UpdateRequestCatalog<_SchemaTipoMovimiento>>,
        ) => undefined,
        deleteTipoMovimiento: (_state, _payload: PayloadAction<number>) => undefined,
        setTipoMovimientoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.tiposMovimientosCombo = action.payload;
        },
    },
});

export const tipoMovimientoActions = tipoMovimientoSlice.actions;
export default tipoMovimientoSlice.reducer;
