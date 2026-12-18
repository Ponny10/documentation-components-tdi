import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _EncuestaSeccion,
    _EncuestaSeccionState,
} from 'models/administracion/catalogos/encuestaSeccion';
import type { _SchemaEncuestaSeccion } from 'pages/administracion/catalogos/encuestaSeccion/schemaEncuestaSeccion';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

const initialState: _EncuestaSeccionState = {
    encuestaSeccionCombo: null,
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
    orderColumns: [],
};

export const encuestaSeccionSlice = createSlice({
    initialState,
    name: 'encuestaSeccion',
    reducers: {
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
        setEncuestaSeccionCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.encuestaSeccionCombo = action.payload;
        },
        getSearchEncuestaSeccion: (_state, _payload: PayloadAction<_RequestParamsSearch>) =>
            undefined,
        setSearchEncuestaSeccion: (
            state,
            action: PayloadAction<_ResponseApiData<_EncuestaSeccion>>,
        ) => {
            state.response = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addEncuestaSeccion: (_state, _action: PayloadAction<_SchemaEncuestaSeccion>) => undefined,
        updateEncuestaSeccion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaEncuestaSeccion>>,
        ) => undefined,
        deleteEncuestaSeccion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const encuestaSeccionActions = encuestaSeccionSlice.actions;
