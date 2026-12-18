import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';

import type { _SchemaTurno } from 'pages/administracion/catalogos/turno/schemaTurno';
import type { _Turno, _TurnoState } from 'models/administracion/catalogos/turno';

const initialState: _TurnoState = {
    horarioDeTurnoCombo: [],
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
    turnoCombo: null,
};

export const turnoSlice = createSlice({
    initialState,
    name: 'turno',
    reducers: {
        getSearchTurno: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchTurno: (state, action: PayloadAction<_ResponseApiData<_Turno>>) => {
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
        setTurnoCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.turnoCombo = action.payload;
        },
        getHorariosDeTurno: (state, _action: PayloadAction<number>) => {
            state.horarioDeTurnoCombo = [];
        },
        setHorariosDeTurno: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.horarioDeTurnoCombo = action.payload;
        },
        addTurno: (_state, _action: PayloadAction<_SchemaTurno>) => undefined,
        updateTurno: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaTurno>>) =>
            undefined,
        deleteTurno: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const turnoActions = turnoSlice.actions;
