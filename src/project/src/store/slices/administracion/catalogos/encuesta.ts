import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Encuesta,
    _EncuestaCompleteMapped,
    _EncuestaCompleteResponse,
    _EncuestaState,
} from 'models/administracion/catalogos/encuesta';
import type {
    _SeccionOption,
    _SeccionQuestion,
} from 'models/administracion/catalogos/encuestaSeccion';
import type { _SchemaEncuesta } from 'pages/administracion/catalogos/encuesta/schemaEncuesta';

const initialState: _EncuestaState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    encuestaCombo: null,
    isEncuestaInnerCRUDOpen: false,
    readOnlyModalEncuestaIneerCRUD: false,
    seccionesAgregadas: [],
    selectedEncuesta: {
        name: '',
        descripcion: '',
        encuestaId: 0,
        encuestaVersionActual: 0,
    },
    selectedQuestion: {} as _SeccionQuestion,
    selectedSeccionId: null,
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

export const encuestaSlice = createSlice({
    initialState,
    name: 'encuesta',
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
        setEncuestaCombo: (state, action: PayloadAction<_CatalogEntry>) => {
            state.encuestaCombo = action.payload;
        },
        getSearchEncuesta: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,

        setSearchEncuesta: (state, action: PayloadAction<_ResponseApiData<_Encuesta>>) => {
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

        addEncuesta: (_state, _payload: PayloadAction<_SchemaEncuesta>) => undefined,

        updateEncuesta: (_state, _payload: PayloadAction<_UpdateRequestCatalog<_SchemaEncuesta>>) =>
            undefined,

        deleteEncuesta: (_state, _payload: PayloadAction<number>) => undefined,

        getCompleteEncuesta: (_state, _payload: PayloadAction<number>) => undefined,

        setCompleteEncuesta: (state, action: PayloadAction<_EncuestaCompleteMapped>) => {
            state.selectedEncuesta = action.payload.selectedEncuesta;
            state.seccionesAgregadas = [
                ...action.payload.seccionesAgregadas,
                {
                    id: `slot-${Date.now()}`,
                    seccionName: '',
                    sexoFk: 0,
                    encuestaSeccionCatalogoFk: 0,
                    questions: [],
                },
            ];
        },

        saveCompleteEncuesta: (_state, _payload: PayloadAction<_EncuestaCompleteMapped>) =>
            undefined,

        setIsEncuestaInnerCRUDOpen: (state, action: PayloadAction<boolean>) => {
            state.isEncuestaInnerCRUDOpen = action.payload;
        },
        setReadOnlyEncuestaInnerCRUD: (state, action: PayloadAction<boolean>) => {
            state.readOnlyModalEncuestaIneerCRUD = action.payload;
        },
        setSelectedSeccionId: (state, action: PayloadAction<number | string | null>) => {
            state.selectedSeccionId = action.payload;
        },
        setSelectedEncuesta: (
            state,
            action: PayloadAction<{ name: string; descripcion: string }>,
        ) => {
            state.selectedEncuesta = {
                name: action.payload.name,
                descripcion: action.payload.descripcion,
                encuestaId: state.selectedEncuesta?.encuestaId ?? 0,
                encuestaVersionActual: state.selectedEncuesta?.encuestaVersionActual ?? 0,
            };
        },
        setSelectedQuestion: (state, action: PayloadAction<_SeccionQuestion>) => {
            state.selectedQuestion = action.payload;
        },
        handleSeccionChange: (
            state,
            action: PayloadAction<{
                slotId: number | string;
                newSeccionId: string;
                seccionName: string;
            }>,
        ) => {
            const { slotId, newSeccionId, seccionName } = action.payload;
            console.log(
                'Handling seccion change for slotId:',
                slotId,
                'with newSeccionId:',
                newSeccionId,
                'and seccionName:',
                seccionName,
            );

            const slot = state.seccionesAgregadas.find((s) => s.id === slotId);

            const wasEmpty = !slot?.encuestaSeccionCatalogoFk;

            state.seccionesAgregadas = state.seccionesAgregadas.map((s) =>
                s.id === slotId
                    ? {
                          ...s,
                          encuestaSeccionCatalogoFk: Number(newSeccionId),
                          seccionName,
                      }
                    : s,
            );

            if (wasEmpty) {
                state.seccionesAgregadas.push({
                    id: `slot-${Date.now()}`,
                    seccionName: '',
                    sexoFk: 0,
                    encuestaSeccionCatalogoFk: 0,
                    questions: [],
                });
            }
        },

        handleRemoveSeccion: (state, action: PayloadAction<number | string>) => {
            const slotId = action.payload;
            console.log('Removing slot with id:', slotId);

            state.seccionesAgregadas = state.seccionesAgregadas.filter((s) => s.id !== slotId);
        },

        handleAddQuestion: (state) => {
            if (!state.selectedSeccionId) return;

            state.seccionesAgregadas = state.seccionesAgregadas.map((s) =>
                s.id === state.selectedSeccionId
                    ? {
                          ...s,
                          questions: [
                              ...s.questions,
                              {
                                  id: `q-${Date.now()}`,
                                  type: { id: 1, descripcion: 'TEXTO' },
                                  question: '',
                                  answer: '',
                                  feminineOnly: 0,
                                  options: [],
                              },
                          ],
                      }
                    : s,
            );
        },

        handleRemoveQuestion: (state, action: PayloadAction<string | number>) => {
            state.seccionesAgregadas = state.seccionesAgregadas.map((s) =>
                s.id === state.selectedSeccionId
                    ? { ...s, questions: s.questions.filter((q) => q.id !== action.payload) }
                    : s,
            );
        },

        handleUpdateQuestion: (
            state,
            action: PayloadAction<{
                questionId: string | number;
                changes: Partial<_SeccionQuestion>;
            }>,
        ) => {
            const { questionId, changes } = action.payload;
            state.seccionesAgregadas = state.seccionesAgregadas.map((s) =>
                s.id === state.selectedSeccionId
                    ? {
                          ...s,
                          questions: s.questions.map((q) =>
                              q.id === questionId ? { ...q, ...changes } : q,
                          ),
                      }
                    : s,
            );
        },

        handleUpdateQuestionOptions: (
            state,
            action: PayloadAction<{ questionId: string | number; options: _SeccionOption[] }>,
        ) => {
            const { questionId, options } = action.payload;
            state.seccionesAgregadas = state.seccionesAgregadas.map((s) =>
                s.id === state.selectedSeccionId
                    ? {
                          ...s,
                          questions: s.questions.map((q) =>
                              q.id === questionId ? { ...q, options } : q,
                          ),
                      }
                    : s,
            );
        },
    },
});

export const encuestaActions = encuestaSlice.actions;
