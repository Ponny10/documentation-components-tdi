import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _OrderColumnsRequest,
    _OrderColumnsResponse,
} from 'models/administracion/catalogos/baseCatalog';
import type {
    _Analito,
    _AnalitoIdentifier,
    _ConfirmActionItem,
    _ConfirmActionRequest,
    _DevalidateItem,
    _OrdenesMultiples,
    _OrdenesMultiplesLoadingKey,
    _OrdenesMultiplesState,
    _RequestOrdenesMultiples,
    _UmbralCasillaResultadoResponse,
    _UpdateOrdenesMultiplesRequest,
} from 'models/laboratorio/ordenesMultiples';
import {
    esAnalitoConSelect,
    findAnalito,
    findEstudio,
    findOrden,
} from 'src/utils/stateless/laboratorio/ordenesMultiplesHelpers';
import { TipoDato } from 'utils/constants';

const initialState: _OrdenesMultiplesState<_OrdenesMultiples> = {
    filters: {
        folio: '',
        ingreso: '',
        paciente: '',
        bolsaClave: '',
        bolsaClaveDesde: '',
        bolsaClaveHasta: '',
        unidadMedicaId: 0,
        tipoOrdenId: 0,
        estudioId: 0,
        fechaCreoInicio: null,
        fechaCreoFin: null,
        esExterno: false,
        enviada: false,
        page: 1,
        pageSize: 10,
    },
    umbralCasillaResultados: [],
    updatedOrdenesMultiples: [],
    selectedAnalito: null,
    orderColumns: [],
    catalogos: null,
    dependenciasCatalogos: {
        context: '',
        dependencies: [],
    },
    dependenciasCatalogosValidation: {
        context: '',
        missingDependencies: [],
    },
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
    loading: {
        guardar: false,
        desvalidar: false,
        cancelar: false,
        asistir: false,
        buscar: false,
    },
};

export const ordenesMultiplesSlice = createSlice({
    initialState,
    name: 'ordenesMultiples',
    reducers: {
        getDependencies: (_state, _action: PayloadAction<string>) => undefined,
        setDependencies: (state, action: PayloadAction<_CatalogDependencies>) => {
            state.dependenciasCatalogos.context = action.payload.context;
            state.dependenciasCatalogos.dependencies = action.payload.dependencies;
        },
        getDependenciesValidation: (_state, _action: PayloadAction<_CatalogValidationRequest>) =>
            undefined,
        setDependenciesValidation: (state, action: PayloadAction<_CatalogValidationResponse>) => {
            state.dependenciasCatalogosValidation.context = action.payload.context;
            state.dependenciasCatalogosValidation.missingDependencies =
                action.payload.missingDependencies;
        },
        getCatalogs: (_state, _payload: PayloadAction<_CatalogValidationRequest>) => undefined,
        setCatalogs: (state, action: PayloadAction<any>) => {
            state.catalogos = action.payload;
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
        setFilters: (state, action: PayloadAction<Partial<_RequestOrdenesMultiples>>) => {
            state.filters = { ...state.filters, ...action.payload };
        },
        getSearchOrdenesMultiples: (_state, _action: PayloadAction<_RequestOrdenesMultiples>) =>
            undefined,
        setSearchOrdenesMultiples: (
            state: _OrdenesMultiplesState<_OrdenesMultiples>,
            action: PayloadAction<_ResponseApiData<_OrdenesMultiples>>,
        ) => {
            state.response.data.info = action.payload.data.info;
            state.response.data.results = action.payload.data.results.map((item) => ({
                ...item,
                checked: false,
                estudios: item.estudios.map((estudio) => ({
                    ...estudio,
                    analito: estudio.analito.map((analito) => ({
                        ...analito,
                        value:
                            !analito.isValid &&
                            analito.tipoDatoFk === TipoDato.BOOLEANO &&
                            !esAnalitoConSelect(analito.analitoClave) &&
                            !analito.value?.trim()
                                ? '0'
                                : (analito.value ?? ''),
                        isValidFromUI: analito.isValidFromUI ?? analito.isValid,
                    })),
                })),
                unidadMedica: item.unidadMedica,
            }));
            state.response.metadata = action.payload.metadata;
        },
        updateOrdenesMultiples: (state, _action: PayloadAction<_UpdateOrdenesMultiplesRequest>) => {
            state.updatedOrdenesMultiples = [];
        },
        devalidateOrdenesMultiples: (
            state,
            _action: PayloadAction<_ConfirmActionRequest<_DevalidateItem>>,
        ) => {
            state.updatedOrdenesMultiples = [];
        },
        addOrdenesMultiplesToUpdate: (state, action: PayloadAction<_ConfirmActionItem[]>) => {
            const newItems = action.payload.filter(
                (item) =>
                    !state.updatedOrdenesMultiples.some(
                        (existing) => existing.resultadoId === item.resultadoId,
                    ),
            );
            state.updatedOrdenesMultiples.push(...newItems);
        },
        removeOrdenesMultiplesToUpdate: (state, action: PayloadAction<number[]>) => {
            state.updatedOrdenesMultiples = state.updatedOrdenesMultiples.filter(
                (item) => !action.payload.includes(item.resultadoId),
            );
        },
        toggleAll: (state, action: PayloadAction<{ checked: boolean }>) => {
            const { checked } = action.payload;
            state.response.data.results.forEach((orden) => {
                orden.estudios.forEach((estudio) => {
                    estudio.analito.forEach((a) => {
                        a.checked = checked;
                        syncUpdatedItems(state, orden.ordenId, a, estudio.estudioClave);
                    });
                });
            });
        },
        toggleAllValidado: (
            state,
            action: PayloadAction<{ ordenId: number; estudioId: number; checked: boolean }>,
        ) => {
            const { ordenId, estudioId, checked } = action.payload;
            const estudio = findEstudio(state.response.data.results, ordenId, estudioId);
            if (!estudio) return;
            estudio.analito.forEach((analito) => {
                if (analito.isValid) return;
                analito.isValidFromUI = checked;
                const updated = state.updatedOrdenesMultiples.find(
                    (item) => item.resultadoId === analito.resultadoId,
                );
                if (updated?.dto) updated.dto.validado = checked;
            });
        },
        validateAll: (state) => {
            state.response.data.results.forEach((orden) => {
                if (orden.tipoEstatusOrdenes.descripcion === 'CANCELADA') return;

                orden.estudios.forEach((estudio) => {
                    estudio.analito.forEach((analito) => {
                        if (analito.isValid) return; // ya validado en BD
                        if (analito.value.trim() === '') return; // no valida resultados vacíos

                        analito.isValidFromUI = true;
                        analito.checked = true;

                        const payloadItem: _ConfirmActionItem = {
                            resultadoId: analito.resultadoId,
                            estudioClave: estudio.estudioClave,
                            ordenFk: orden.ordenId,
                            dto: {
                                resultado: analito.value,
                                validado: true,
                                comentario: analito.comentario,
                            },
                        };

                        const existingIndex = state.updatedOrdenesMultiples.findIndex(
                            (item) => item.resultadoId === analito.resultadoId,
                        );

                        if (existingIndex === -1) {
                            state.updatedOrdenesMultiples.push(payloadItem);
                        } else {
                            state.updatedOrdenesMultiples[existingIndex] = payloadItem;
                        }
                    });
                });
            });
        },
        toggleOrden: (state, action: PayloadAction<{ ordenId: number }>) => {
            const { ordenId } = action.payload;
            const orden = findOrden(state.response.data.results, ordenId);
            if (!orden) return;
            const shouldCheck = !orden.estudios.every((e) => e.analito.every((a) => a.checked));
            orden.estudios.forEach((estudio) => {
                estudio.analito.forEach((a) => {
                    a.checked = shouldCheck;
                    syncUpdatedItems(state, orden.ordenId, a, estudio.estudioClave);
                });
            });
        },
        toggleEstudio: (state, action: PayloadAction<{ ordenId: number; estudioId: number }>) => {
            const { ordenId, estudioId } = action.payload;
            const estudio = findEstudio(state.response.data.results, ordenId, estudioId);
            if (!estudio) return;
            const shouldCheck = !estudio.analito.every((a) => a.checked);
            estudio.analito.forEach((a) => {
                a.checked = shouldCheck;
                syncUpdatedItems(state, ordenId, a, estudio.estudioClave);
            });
        },
        toggleAnalito: (state, action: PayloadAction<_AnalitoIdentifier>) => {
            const { ordenId, estudioId, analitoId } = action.payload;
            const analito = findAnalito(state.response.data.results, ordenId, estudioId, analitoId);
            if (!analito) return;
            analito.checked = !analito.checked;
            syncUpdatedItems(
                state,
                ordenId,
                analito,
                findEstudio(state.response.data.results, ordenId, estudioId)?.estudioClave,
            );
        },
        toggleValidado: (state, action: PayloadAction<_AnalitoIdentifier>) => {
            const { ordenId, estudioId, analitoId } = action.payload;
            const analito = findAnalito(state.response.data.results, ordenId, estudioId, analitoId);
            if (!analito) return;
            analito.isValidFromUI = !analito.isValidFromUI;
            const existingIndex = state.updatedOrdenesMultiples.findIndex(
                (item) => item.resultadoId === analito.resultadoId,
            );
            const payloadItem: _ConfirmActionItem = {
                resultadoId: analito.resultadoId,
                estudioClave: findEstudio(state.response.data.results, ordenId, estudioId)
                    ?.estudioClave,
                ordenFk: ordenId,
                dto: {
                    resultado: analito.value,
                    validado: analito.isValidFromUI,
                    comentario: analito.comentario,
                },
            };
            if (existingIndex !== -1) {
                state.updatedOrdenesMultiples[existingIndex] = payloadItem;
            }
        },
        updateAnalitoValue: (
            state,
            action: PayloadAction<_AnalitoIdentifier & { value: string }>,
        ) => {
            const { ordenId, estudioId, analitoId, value } = action.payload;
            const analito = findAnalito(state.response.data.results, ordenId, estudioId, analitoId);
            if (!analito) return;
            analito.value = value;
            const existingIndex = state.updatedOrdenesMultiples.findIndex(
                (item) => item.resultadoId === analito.resultadoId,
            );
            const payloadItem: _ConfirmActionItem = {
                resultadoId: analito.resultadoId,
                estudioClave: findEstudio(state.response.data.results, ordenId, estudioId)
                    ?.estudioClave,
                ordenFk: ordenId,
                dto: {
                    resultado: value,
                    validado: analito.isValidFromUI,
                    comentario: analito.comentario,
                },
            };
            if (existingIndex !== -1) {
                state.updatedOrdenesMultiples[existingIndex] = payloadItem;
            }
        },
        getUmbralCasillaResultados: () => undefined,
        setUmbralCasillaResultados: (
            state,
            action: PayloadAction<_UmbralCasillaResultadoResponse>,
        ) => {
            state.umbralCasillaResultados = action.payload;
        },
        getVerifiedResult: (
            _state,
            _action: PayloadAction<{
                resultado: string;
                interpretacionesRangoId: string;
                analitoId: number;
                ordenId: number;
                estudioId: number;
            }>,
        ) => undefined,
        setVerifiedResult: (
            state,
            action: PayloadAction<{
                analitoId: number;
                ordenId: number;
                estudioId: number;
                verified: string;
            }>,
        ) => {
            const { analitoId, ordenId, estudioId, verified } = action.payload;
            const analito = findAnalito(state.response.data.results, ordenId, estudioId, analitoId);
            if (!analito) return;
            analito.colorHex = verified;
        },
        asistirOrden: (_state, _action: PayloadAction<string>) => undefined,
        cancelarOrden: (
            _state,
            _action: PayloadAction<{
                id: number;
                data: { password: string; data: { motivoCancelacion: string | null } };
            }>,
        ) => undefined,
        setComment: (state, action: PayloadAction<_AnalitoIdentifier & { comentario: string }>) => {
            const { ordenId, estudioId, analitoId, comentario } = action.payload;
            const analito = findAnalito(state.response.data.results, ordenId, estudioId, analitoId);
            if (!analito) return;
            analito.comentario = comentario;
            const existingIndex = state.updatedOrdenesMultiples.findIndex(
                (item) => item.resultadoId === analito.resultadoId,
            );
            const payloadItem: _ConfirmActionItem = {
                resultadoId: analito.resultadoId,
                estudioClave: findEstudio(state.response.data.results, ordenId, estudioId)
                    ?.estudioClave,
                ordenFk: ordenId,
                dto: {
                    resultado: analito.value,
                    validado: analito.isValidFromUI,
                    comentario,
                },
            };
            if (existingIndex !== -1) {
                state.updatedOrdenesMultiples[existingIndex] = payloadItem;
            }
        },
        setSelectedAnalito: (
            state,
            action: PayloadAction<(_AnalitoIdentifier & { comentario: string }) | null>,
        ) => {
            state.selectedAnalito = action.payload;
        },
        setLoading: (
            state,
            action: PayloadAction<{ key: _OrdenesMultiplesLoadingKey; value: boolean }>,
        ) => {
            state.loading[action.payload.key] = action.payload.value;
        },
    },
});

const syncUpdatedItems = (
    state: _OrdenesMultiplesState<_OrdenesMultiples>,
    ordenId: number,
    analito: _Analito & { checked: boolean },
    estudioClave: string | undefined,
) => {
    const existingIndex = state.updatedOrdenesMultiples.findIndex(
        (item) => item.resultadoId === analito.resultadoId,
    );
    if (analito.checked && existingIndex === -1) {
        state.updatedOrdenesMultiples.push({
            resultadoId: analito.resultadoId,
            estudioClave,
            ordenFk: ordenId,
            dto: {
                resultado: analito.value,
                validado: analito.isValidFromUI ?? analito.isValid,
                comentario: analito.comentario,
            },
        });
    } else if (!analito.checked && existingIndex !== -1) {
        state.updatedOrdenesMultiples.splice(existingIndex, 1);
    }
};

export const ordenesMultiplesActions = ordenesMultiplesSlice.actions;
