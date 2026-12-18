import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _Estudio,
    _EstudioState,
    _ReglasFormatForEstudio,
} from 'models/administracion/catalogos/estudio';
import type { _SchemaEstudio } from 'pages/administracion/catalogos/estudio/schemaEstudio';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Analito, _AnalitoByIdForEstudio } from 'models/administracion/catalogos/analito';
import type { _ReglaInterpretacionRow } from 'models/administracion/catalogos/reglasInterpretaciones';

const initialState: _EstudioState = {
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
    estudiosCombo: null,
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
    selectedAnalito: null,
    analitosOfSelectedEstudio: [],
    removedAnalitosReglasIds: [],
    selectedEstudioId: null,
};

export const estudioSlice = createSlice({
    initialState,
    name: 'estudio',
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
        setComboEstudio: (state, action: PayloadAction<_CatalogEntry>) => {
            state.estudiosCombo = action.payload;
        },
        getSearchEstudio: (_state, _payload: PayloadAction<_RequestParamsSearch>) => undefined,
        setSearchEstudio: (state, action: PayloadAction<_ResponseApiData<_Estudio>>) => {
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
        addEstudio: (_state, _action: PayloadAction<_SchemaEstudio>) => undefined,
        updateEstudio: (_state, _action: PayloadAction<_UpdateRequestCatalog<_SchemaEstudio>>) =>
            undefined,
        deleteEstudio: (_state, _action: PayloadAction<number | string>) => undefined,
        setSelectedEstudioId: (state, action: PayloadAction<number | null>) => {
            state.selectedEstudioId = action.payload;
        },
        addEstudioAnalito: (
            state,
            action: PayloadAction<
                Partial<_AnalitoByIdForEstudio> & {
                    analitosId: number | string;
                    clave: string;
                    descripcion: string;
                    estudioFk?: number;
                    tipoDatoFk: number;
                    tipoProcesamientoFk: number;
                    unidadMedidaFk: number;
                    reglas: _ReglaInterpretacionRow[];
                }
            >,
        ) => {
            state.analitosOfSelectedEstudio.push({ ...action.payload });
        },
        updateEstudioAnalito: (state, action) => {
            const index = state.analitosOfSelectedEstudio.findIndex(
                (analito) => analito.analitosId.toString() === action.payload.analitosId.toString(),
            );

            if (index === -1) return;

            const updated = {
                ...action.payload,
                reglas: action.payload.reglas ?? [],
            };

            state.analitosOfSelectedEstudio[index] = updated;

            if (
                state.selectedAnalito?.analitosId.toString() ===
                action.payload.analitosId.toString()
            ) {
                state.selectedAnalito = updated;
            }
        },
        removeEstudioAnalito: (state, action: PayloadAction<string | number>) => {
            state.analitosOfSelectedEstudio = state.analitosOfSelectedEstudio.filter(
                (analito) => analito.analitosId.toString() !== action.payload.toString(),
            );
        },
        clearEstudioAnalitos: (state) => {
            state.analitosOfSelectedEstudio = [];
        },
        selectAnalito: (state, action: PayloadAction<string | null>) => {
            if (action.payload === null) {
                state.selectedAnalito = null;
                state.removedAnalitosReglasIds = [];
                return;
            }

            const foundAnalito = state.analitosOfSelectedEstudio.find(
                (analito) => analito.analitosId.toString() === action.payload,
            );
            state.selectedAnalito = foundAnalito ?? null;
        },
        createCompleteEstudio: (
            _state,
            _action: PayloadAction<_SchemaEstudio & { estudioId?: number }>,
        ) => undefined,
        getEstudioAnalitosById: (_state, _action: PayloadAction<number>) => undefined,
        setEstudioAnalitosById: (state, action: PayloadAction<_AnalitoByIdForEstudio[]>) => {
            state.analitosOfSelectedEstudio = action.payload;
        },
        getSelectedAnalitoReglas: (_state, _action: PayloadAction<number>) => undefined,
        setSelectedAnalitoReglas: (
            state,
            action: PayloadAction<{ analitoId: number; reglas: _ReglaInterpretacionRow[] }>,
        ) => {
            const { analitoId, reglas: reglasServidor } = action.payload;

            const analitoIndex = state.analitosOfSelectedEstudio.findIndex(
                (a) => a.analitosId === analitoId,
            );

            if (analitoIndex === -1) return;

            const analito = state.analitosOfSelectedEstudio[analitoIndex];

            const reglasNuevasLocales = (analito.reglas ?? []).filter(
                (r) => !r.reglaInterpretacionesId,
            );

            const reglasServerFiltradas = reglasServidor
                .map((r) => ({
                    ...r,
                    id: r.reglaInterpretacionesId ?? Date.now().toString(),
                }))
                .filter(
                    (r) =>
                        r.reglaInterpretacionesId &&
                        !state.removedAnalitosReglasIds.includes(r.reglaInterpretacionesId),
                );

            const reglasFinales = [...reglasServerFiltradas, ...reglasNuevasLocales];

            state.analitosOfSelectedEstudio[analitoIndex] = {
                ...analito,
                reglas: reglasFinales,
            };

            if (state.selectedAnalito?.analitosId === analitoId) {
                state.selectedAnalito = {
                    ...state.selectedAnalito,
                    reglas: reglasFinales,
                };
            }
        },
        addReglaLocalToSelectedAnalito: (state) => {
            if (!state.selectedAnalito) return;

            const nuevaRegla: _ReglaInterpretacionRow = {
                id: Date.now().toString(),
                tipoMetodoInterpretacionesFk: 1,
                tipoEdadMedidaFk: 3,
                edadMaxima: 0,
                sexoFk: 1,
            };
            state.selectedAnalito.reglas = [...(state.selectedAnalito.reglas ?? []), nuevaRegla];

            state.analitosOfSelectedEstudio = state.analitosOfSelectedEstudio.map((analito) =>
                analito.analitosId === state.selectedAnalito?.analitosId
                    ? { ...analito, reglas: state.selectedAnalito.reglas }
                    : analito,
            );
        },
        updateReglaInSelectedAnalito: (
            state,
            action: PayloadAction<{
                reglaId: string | number;
                field: keyof _ReglaInterpretacionRow;
                value: any;
            }>,
        ) => {
            if (!state.selectedAnalito?.reglas) return;
            const { reglaId, field, value } = action.payload;
            state.selectedAnalito.reglas = state.selectedAnalito.reglas.map((regla) =>
                regla.id === reglaId ? { ...regla, [field]: value } : regla,
            );
            state.analitosOfSelectedEstudio = state.analitosOfSelectedEstudio.map((analito) =>
                analito.analitosId === state.selectedAnalito?.analitosId
                    ? { ...analito, reglas: state.selectedAnalito.reglas }
                    : analito,
            );
        },
        removeReglaFromSelectedAnalito: (
            state,
            action: PayloadAction<{ id: string | number; reglaInterpretacionesId?: number }>,
        ) => {
            if (!state.selectedAnalito) return;
            const { id, reglaInterpretacionesId } = action.payload;

            state.selectedAnalito.reglas = state.selectedAnalito.reglas?.filter((r) => r.id !== id);

            if (reglaInterpretacionesId) {
                state.removedAnalitosReglasIds.push(reglaInterpretacionesId);
            }

            state.analitosOfSelectedEstudio = state.analitosOfSelectedEstudio.map((analito) =>
                analito.analitosId === state.selectedAnalito?.analitosId
                    ? { ...analito, reglas: state.selectedAnalito.reglas }
                    : analito,
            );
        },
        clearRemovedAnalitosReglasIds: (state) => {
            state.removedAnalitosReglasIds = [];
        },
        loadAllAnalitosReglas: (_state) => undefined,
        initNewAnalito: (state) => {
            state.removedAnalitosReglasIds = [];
            const tempId = Date.now().toString();
            state.selectedAnalito = {
                analitosId: tempId,
                clave: '',
                descripcion: '',
                estudioFk: state.selectedEstudioId ?? undefined,
                tipoDatoFk: 0,
                tipoProcesamientoFk: 0,
                unidadMedidaFk: 0,
                reglas: [],
            };
        },
    },
});

export const estudioActions = estudioSlice.actions;
