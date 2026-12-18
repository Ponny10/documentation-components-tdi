import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Especialidad,
    _EspecialidadState,
} from 'models/administracion/catalogos/especialidades';
import type { _SchemaEspecialidades } from 'pages/administracion/catalogos/especialidades/schemaEspecialidades';

const initialState: _EspecialidadState = {
    especialidadesCombo: null,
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

export const especialidadSlice = createSlice({
    initialState,
    name: 'especialidades',
    reducers: {
        getSearchEspecialidad: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchEspecialidad: (state, action: PayloadAction<_ResponseApiData<_Especialidad>>) => {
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
        setEspecialidadesCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.especialidadesCombo = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.response.data.info.currentPage = action.payload;
        },
        setPageSize: (state, action: PayloadAction<number>) => {
            state.response.data.info.pageSize = action.payload;
        },
        addEspecialidad: (_state, _action: PayloadAction<_SchemaEspecialidades>) => undefined,
        updateEspecialidad: (
            _state,
            _action: PayloadAction<_UpdateRequestCatalog<_SchemaEspecialidades>>,
        ) => undefined,
        deleteEspecialidad: (_state, _action: PayloadAction<number>) => undefined,
    },
});

export const especialidadActions = especialidadSlice.actions;
