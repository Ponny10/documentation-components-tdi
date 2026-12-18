// store/slices/searchPaciente/searchPacienteSlice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente, _RequestParamsPaciente } from 'models/dashboard/ingreso/FormIngreso';
import type {
    _PacienteSimilarProps,
    _SearchPacienteContextState,
    _SearchPacienteState,
} from 'models/general/searchPaciente';

const emptyContext: _SearchPacienteContextState = {
    showModal: false,
    orderColumns: [],
    pacienteSelected: null,
    pacienteSimilar: false,
    pacienteSimilarProps: { nombre: '' },
    data: {
        info: { count: 0, currentPage: 1, next: '', pages: 0, pageSize: 10, prev: '' },
        results: [],
    },
};

const initialState: _SearchPacienteState = {};

function ensureContext(state: _SearchPacienteState, contextId: string) {
    if (!state[contextId]) {
        state[contextId] = structuredClone(emptyContext);
    }
    return state[contextId];
}

export const searchPacienteSlice = createSlice({
    name: 'searchPaciente',
    initialState,
    reducers: {
        setShowModal: (state, action: PayloadAction<{ contextId: string; value: boolean }>) => {
            ensureContext(state, action.payload.contextId).showModal = action.payload.value;
        },
        getSearchPaciente: (
            _state,
            _action: PayloadAction<{ contextId: string } & _RequestParamsPaciente>,
        ) => undefined,
        setSearchPaciente: (
            state,
            action: PayloadAction<{
                contextId: string;
                info: _SearchPacienteContextState['data']['info'];
                results: _Paciente[];
            }>,
        ) => {
            const ctx = ensureContext(state, action.payload.contextId);
            ctx.data.info = action.payload.info;
            ctx.data.results = action.payload.results;
        },
        setCurrentPage: (state, action: PayloadAction<{ contextId: string; page: number }>) => {
            ensureContext(state, action.payload.contextId).data.info.currentPage =
                action.payload.page;
        },
        setPageSize: (state, action: PayloadAction<{ contextId: string; size: number }>) => {
            ensureContext(state, action.payload.contextId).data.info.pageSize = action.payload.size;
        },
        setPacienteSelected: (
            state,
            action: PayloadAction<{ contextId: string; paciente: _Paciente | null }>,
        ) => {
            ensureContext(state, action.payload.contextId).pacienteSelected =
                action.payload.paciente;
        },
        setPacienteSimilar: (
            state,
            action: PayloadAction<{ contextId: string; value: boolean }>,
        ) => {
            ensureContext(state, action.payload.contextId).pacienteSimilar = action.payload.value;
        },
        setPacienteSimilarProps: (
            state,
            action: PayloadAction<{ contextId: string; props: _PacienteSimilarProps }>,
        ) => {
            ensureContext(state, action.payload.contextId).pacienteSimilarProps =
                action.payload.props;
        },
        resetContext: (state, action: PayloadAction<{ contextId: string }>) => {
            state[action.payload.contextId] = structuredClone(emptyContext);
        },
        getOrderColumns: (_state, _action: PayloadAction<{ contextId: string; vistaId: number }>) =>
            undefined,
        setOrderColumns: (
            state,
            action: PayloadAction<{ contextId: string; orderColumns: _OrderColumns[] }>,
        ) => {
            ensureContext(state, action.payload.contextId).orderColumns =
                action.payload.orderColumns;
        },
    },
});

export const searchPacienteActions = searchPacienteSlice.actions;
