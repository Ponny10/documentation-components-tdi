import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Irradiacion,
    _IrradiacionState,
} from 'models/administracion/catalogos/irradiaciones';
import type { _SchemaIrradiacion } from 'pages/administracion/catalogos/irradiaciones/schemaIrradiacion';

const initialState: _IrradiacionState = {
    irradiacionesList: [],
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

export const irradiacionesSlice = createSlice({
    initialState,
    name: 'irradiaciones',
    reducers: {
        getSearchIrradiacion: (_state, _action: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchIrradiacion: (state, action: PayloadAction<_ResponseApiData<_Irradiacion>>) => {
            state.response = action.payload;
        },
        getIrradiacionesList: () => undefined,
        setIrradiacionesList: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.irradiacionesList = action.payload;
        },
        getOrderColumns: (_state, _action: PayloadAction<number>) => undefined,
        setOrderColumns: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = action.payload;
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
        setUpdatetOrderColumns: (_state, _action: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addIrradiacion: (_state, _action: PayloadAction<_SchemaIrradiacion>) => undefined,
        updateIrradiacion: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaIrradiacion>>,
        ) => undefined,
        deleteIrradiacion: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const irradiacionesActions = irradiacionesSlice.actions;
