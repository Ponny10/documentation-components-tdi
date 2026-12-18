import { createAction, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _EstadoOperacionFallaEquipoLIS,
    _FallaEquipoLIS,
    _FallaEquipoLISState,
    _OperacionFallaEquipoLIS,
} from 'models/administracion/catalogos/fallaEquipoLIS';

const initialState: _FallaEquipoLISState = {
    busqueda: '',
    estadoOperacion: 'inactiva',
    fallaIdEnviandoCorreo: null,
    orderColumns: [],
    response: {
        data: {
            info: { count: 0, pages: 0, currentPage: 1, pageSize: 10, next: '', prev: '' },
            results: [],
        },
        metadata: { vista: { id: 0, nombre: '' } },
    },
};

export const fallaEquipoLISSlice = createSlice({
    initialState,
    name: 'fallaEquipoLIS',
    reducers: {
        getSearch: (state, { payload }: PayloadAction<_RequestParamsSearch>) => {
            state.busqueda = payload.busqueda;
        },
        setSearch: (state, { payload }: PayloadAction<_ResponseApiData<_FallaEquipoLIS>>) => {
            state.response = payload;
        },
        setCurrentPage: (state, { payload }: PayloadAction<number>) => {
            state.response.data.info.currentPage = payload;
        },
        setPageSize: (state, { payload }: PayloadAction<number>) => {
            state.response.data.info.pageSize = payload;
        },
        setEstadoOperacion: (state, { payload }: PayloadAction<_EstadoOperacionFallaEquipoLIS>) => {
            state.estadoOperacion = payload;
        },
        setFallaIdEnviandoCorreo: (state, { payload }: PayloadAction<number | null>) => {
            state.fallaIdEnviandoCorreo = payload;
        },
        setOrderColumns: (state, { payload }: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumns = payload;
        },
        updateOrderColumnsVisibility: (
            state,
            { payload }: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const column = state.orderColumns.find(
                ({ vistaColumnaId }) => vistaColumnaId === payload.id,
            );
            if (column) column.visible = payload.visible;
        },
    },
});

export const fallaEquipoLISActions = {
    ...fallaEquipoLISSlice.actions,
    getEquipos: createAction('fallaEquipoLIS/getEquipos'),
    operarFalla: createAction<_OperacionFallaEquipoLIS>('fallaEquipoLIS/operarFalla'),
    enviarCorreo: createAction<number>('fallaEquipoLIS/enviarCorreo'),
    getOrderColumns: createAction<number>('fallaEquipoLIS/getOrderColumns'),
    updateOrderColumns: createAction<_OrderColumnsRequest[]>('fallaEquipoLIS/updateOrderColumns'),
};
