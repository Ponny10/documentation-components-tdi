import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { _OrdenRequest, _OrdenState } from 'models/laboratorio/orden';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Paciente,
    _RequestParamsPaciente,
} from 'models/dashboard/ingreso/FormIngreso';

const initialState: _OrdenState = {
    filterPaciente: { page: 1, pageSize: 10 },
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    orderColumnsPacientes: [],
    paciente: {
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

export const ordenSlice = createSlice({
    initialState,
    name: 'orden',
    reducers: {
        getCatalogDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setCatalogDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos.context = action.payload.context;
            state.dependenciasCatalogos.dependencies = action.payload.dependencies;
        },
        getCatalogDependenciesValidation: (
            _state,
            _action: PayloadAction<_CatalogValidationRequest>,
        ) => undefined,
        setCatalogDependenciesValidation: (
            state,
            action: PayloadAction<_CatalogValidationResponse>,
        ) => {
            state.dependenciasCatalogosValidation.context = action.payload.context;
            state.dependenciasCatalogosValidation.missingDependencies =
                action.payload.missingDependencies;
        },
        getCatalogs: (_state, _payload: PayloadAction<_CatalogValidationRequest>) => undefined,
        getPacienteSearch: (_state, _action: PayloadAction<_RequestParamsPaciente>) => undefined,
        setPacienteSearch: (
            state: _OrdenState,
            action: PayloadAction<_ResponseApiData<_Paciente>>,
        ) => {
            state.paciente = action.payload;
        },
        getOrderColumnsPaciente: (_state, _payload: PayloadAction<number>) => undefined,
        setOrderColumnsPaciente: (state, action: PayloadAction<_OrderColumnsResponse[]>) => {
            state.orderColumnsPacientes = action.payload;
        },
        setFilters: (state, action: PayloadAction<Partial<_RequestParamsPaciente>>) => {
            state.filterPaciente = { ...state.filterPaciente, ...action.payload };
        },
        setCurrentPagePaciente: (state, action: PayloadAction<number>) => {
            state.paciente.data.info.currentPage = action.payload;
        },
        setPageSizePaciente: (state, action: PayloadAction<number>) => {
            state.paciente.data.info.pageSize = action.payload;
        },
        updateOrderColumnsVisibilityPaciente: (
            state,
            action: PayloadAction<{ id: number; visible: boolean }>,
        ) => {
            const { id, visible } = action.payload;
            state.orderColumnsPacientes = state.orderColumnsPacientes.map((col) =>
                col.vistaColumnaId === id ? { ...col, visible } : col,
            );
        },
        setUpdatetOrderColumnsPaciente: (_state, _payload: PayloadAction<_OrderColumnsRequest[]>) =>
            undefined,
        addOrden: (_state, _action: PayloadAction<_OrdenRequest>) => undefined,
    },
});

export const ordenActions = ordenSlice.actions;
