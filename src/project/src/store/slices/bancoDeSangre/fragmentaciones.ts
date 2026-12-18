import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
    _BolsaFragmentacionSearchParams,
    _BolsaFragmentacionSearchResponse,
    _FragmentarBolsasResponse,
} from 'models/bancoDeSangre/bolsas';
import type {
    _ComponenteFraccionamiento,
    _ComponenteUI,
    _FragmentacionComponenteItem,
    _FragmentacionState,
} from 'models/bancoDeSangre/fragmentaciones';
import type { RootState } from 'store/index';

const toggleFolioLoading = (list: string[], folio: string, loading: boolean) =>
    loading ? (list.includes(folio) ? list : [...list, folio]) : list.filter((f) => f !== folio);

const initialState: _FragmentacionState = {
    componentes: [],
    selectedComponentIds: [],
    bolsas: [],
    bolsasBD: [],
    foliosBolsas: [],
    rangeFrom: '',
    rangeTo: '',
    loading: {
        fragmentar: false,
        guardar: false,
        revertirBolsa: [],
        pasarAAlmacen: [],
        buscar: false,
        componentes: false,
    },
};

export const fragmentacionesSlice = createSlice({
    initialState,
    name: 'fragmentaciones',
    reducers: {
        getComponentes: (_state, _action: PayloadAction<void>) => {},
        setComponentes: (state, action: PayloadAction<_FragmentacionComponenteItem[]>) => {
            state.componentes = action.payload;
        },
        getBolsasFragmentacion: (
            _state,
            _action: PayloadAction<_BolsaFragmentacionSearchParams>,
        ) => {},

        setBolsasFragmentacion: (
            state,
            action: PayloadAction<_BolsaFragmentacionSearchResponse>,
        ) => {
            state.bolsas = action.payload;
            state.bolsasBD = action.payload;
        },

        setRangeFrom: (state, action: PayloadAction<string>) => {
            state.rangeFrom = action.payload;
        },
        setRangeTo: (state, action: PayloadAction<string>) => {
            state.rangeTo = action.payload;
        },
        getFoliosBolsas: () => {},
        setFoliosBolsas: (state, action: PayloadAction<{ Folio: number }[]>) => {
            state.foliosBolsas = action.payload;
        },
        toggleComponenteChecked: (state, action: PayloadAction<number | string>) => {
            const id = action.payload;
            const idx = state.selectedComponentIds.indexOf(id);
            if (idx === -1) {
                state.selectedComponentIds.push(id);
            } else {
                state.selectedComponentIds.splice(idx, 1);
            }
        },
        clearSelection: (state) => {
            state.selectedComponentIds = [];
        },
        toggleFolioBolsaChecked: (state, action: PayloadAction<number>) => {
            const folio = action.payload;
            const idx = state.foliosBolsas.findIndex((f) => f.Folio === folio);
            if (idx === -1) {
                state.foliosBolsas.push({ Folio: folio });
            } else {
                state.foliosBolsas.splice(idx, 1);
            }
        },
        toggleSelectAllFolios: (state, action: PayloadAction<number[]>) => {
            const allFolios = action.payload;
            const allSelected =
                allFolios.length > 0 &&
                allFolios.every((folio) => state.foliosBolsas.some((f) => f.Folio === folio));

            state.foliosBolsas = allSelected ? [] : allFolios.map((folio) => ({ Folio: folio }));
        },
        clearFoliosBolsas: (state) => {
            state.foliosBolsas = [];
        },
        fragmentar: () => {},
        guardarFragmentaciones: () => {},
        revertirBolsa: (_state, _action: PayloadAction<string>) => {},
        pasarBolsaAAlmacen: (_state, _action: PayloadAction<string>) => {},
        setBolsasFragmentadas: (state, action: PayloadAction<_FragmentarBolsasResponse>) => {
            const { componentes, bolsas } = action.payload;

            const componentesInfoMap = new Map(componentes.map((c) => [c.componenteId, c]));
            const catalogoDescripcionMap = new Map(
                state.componentes.map((c) => [c.id, c.descripcion]),
            );
            const bolsasComponentesMap = new Map(bolsas.map((b) => [b.folio, b.componentes]));

            state.bolsas = state.bolsas.map((bolsa) => {
                const componentesBolsa = bolsasComponentesMap.get(bolsa.bolsaClave);

                if (!componentesBolsa) return bolsa;

                return {
                    ...bolsa,
                    fragmentada: true,
                    componente: componentesBolsa.map((bc): _ComponenteFraccionamiento => {
                        const info = componentesInfoMap.get(bc.componenteId);

                        return {
                            componenteId: `${bolsa.bolsaClave}-${bc.componenteId}`,
                            componenteFk: bc.componenteId, // id numérico -> para guardar
                            componenteClave: info?.componenteClave ?? String(bc.componenteId), // texto -> para mostrar
                            componenteDescripcion:
                                catalogoDescripcionMap.get(bc.componenteId) ??
                                `Componente ${bc.componenteId}`,
                            anticuagulanteId: bc.anticuagulanteId,
                            anticuagulante: bc.anticuagulante,
                            volumen: info ? `${info.volumenIdeal}` : '',
                            fechaCaducidad: bc.fechaCaducidad,
                        };
                    }),
                };
            });
        },
        updateVolumenComponente: (
            state,
            action: PayloadAction<{ componenteId: string; volumen: string }>,
        ) => {
            const { componenteId, volumen } = action.payload;
            for (const bolsa of state.bolsas) {
                const componente = bolsa.componente.find((c) => c.componenteId === componenteId);
                if (componente) {
                    componente.volumen = volumen;
                    break;
                }
            }
        },
        revertir: (state) => {
            const seleccionadas = new Set(state.foliosBolsas.map((f) => String(f.Folio)));
            const originalesPorClave = new Map(
                state.bolsasBD.map((b) => [b.bolsaClave, b] as const),
            );

            state.bolsas = state.bolsas.map((bolsa) =>
                seleccionadas.has(bolsa.bolsaClave)
                    ? (originalesPorClave.get(bolsa.bolsaClave) ?? bolsa)
                    : bolsa,
            );
        },
        setLoadingFragmentar: (state, action: PayloadAction<boolean>) => {
            state.loading.fragmentar = action.payload;
        },
        setLoadingGuardar: (state, action: PayloadAction<boolean>) => {
            state.loading.guardar = action.payload;
        },
        setLoadingRevertirBolsa: (
            state,
            action: PayloadAction<{ folio: string; loading: boolean }>,
        ) => {
            const { folio, loading } = action.payload;
            state.loading.revertirBolsa = toggleFolioLoading(
                state.loading.revertirBolsa,
                folio,
                loading,
            );
        },
        setLoadingPasarAAlmacen: (
            state,
            action: PayloadAction<{ folio: string; loading: boolean }>,
        ) => {
            const { folio, loading } = action.payload;
            state.loading.pasarAAlmacen = toggleFolioLoading(
                state.loading.pasarAAlmacen,
                folio,
                loading,
            );
        },
        setLoadingBuscar: (state, action: PayloadAction<boolean>) => {
            state.loading.buscar = action.payload;
        },
        setLoadingComponentes: (state, action: PayloadAction<boolean>) => {
            state.loading.componentes = action.payload;
        },
    },
});

export const fragmentacionesActions = fragmentacionesSlice.actions;

const selectFragmentacionesState = (state: RootState) => state.bancoDeSangre.fragmentaciones;

export const selectComponentes = (state: RootState) =>
    selectFragmentacionesState(state).componentes;

export const selectSelectedComponentIds = (state: RootState) =>
    selectFragmentacionesState(state).selectedComponentIds;

export const selectComponentesUI = createSelector(
    selectComponentes,
    selectSelectedComponentIds,
    (componentes, selectedIds): _ComponenteUI[] =>
        componentes.map((componente) => ({
            ...componente,
            checked: selectedIds.includes(componente.id),
        })),
);

export const selectSelectedComponentesCount = createSelector(
    selectSelectedComponentIds,
    (selectedIds) => selectedIds.length,
);

export const selectFoliosBolsas = (state: RootState) =>
    selectFragmentacionesState(state).foliosBolsas;

export const selectSelectedFolioNumbers = createSelector(selectFoliosBolsas, (folios) =>
    folios.map((f) => f.Folio),
);

export const selectSelectedFoliosCount = createSelector(
    selectFoliosBolsas,
    (folios) => folios.length,
);

export const makeSelectIsFolioSelected = (folio: number) =>
    createSelector(selectSelectedFolioNumbers, (folios) => folios.includes(folio));

export const makeSelectAreAllFoliosSelected = (allFolios: number[]) =>
    createSelector(
        selectSelectedFolioNumbers,
        (selected) => allFolios.length > 0 && allFolios.every((folio) => selected.includes(folio)),
    );

export const selectBolsas = (state: RootState) => selectFragmentacionesState(state).bolsas;

export const selectSelectedBolsas = createSelector(
    selectBolsas,
    selectSelectedFolioNumbers,
    (bolsas, folios) => bolsas.filter((b) => folios.includes(Number(b.bolsaClave))),
);

export const selectHasFragmentedSelected = createSelector(selectSelectedBolsas, (bolsas) =>
    bolsas.some((b) => b.fragmentada),
);

export const selectAllSelectedNotFragmented = createSelector(selectSelectedBolsas, (bolsas) =>
    bolsas.length > 0 ? bolsas.every((b) => !b.fragmentada) : false,
);

export const selectCanRevertir = selectHasFragmentedSelected;

export const selectCanFragmentar = createSelector(
    selectAllSelectedNotFragmented,
    selectSelectedComponentesCount,
    (allNotFragmented, selectedComponentesCount) =>
        allNotFragmented && selectedComponentesCount > 0,
);

export const selectRangeFrom = (state: RootState) => selectFragmentacionesState(state).rangeFrom;

export const selectRangeTo = (state: RootState) => selectFragmentacionesState(state).rangeTo;

export const selectBolsaFragmentacionParams = createSelector(
    selectRangeFrom,
    selectRangeTo,
    (desde, hasta): _BolsaFragmentacionSearchParams => ({
        desde: desde.trim(),
        hasta: hasta.trim(),
    }),
);

export const selectLoadingFragmentar = (state: RootState) =>
    selectFragmentacionesState(state).loading.fragmentar;

export const selectLoadingGuardar = (state: RootState) =>
    selectFragmentacionesState(state).loading.guardar;

export const makeSelectIsRevertirBolsaLoading = (folio: number) => (state: RootState) =>
    selectFragmentacionesState(state).loading.revertirBolsa.includes(folio.toString());

export const makeSelectIsPasarAAlmacenLoading = (folio: number) => (state: RootState) =>
    selectFragmentacionesState(state).loading.pasarAAlmacen.includes(folio.toString());

export const selectLoadingBuscar = (state: RootState) =>
    selectFragmentacionesState(state).loading.buscar;

export const selectLoadingComponentes = (state: RootState) =>
    selectFragmentacionesState(state).loading.componentes;

export const fragmentacionesSelectors = {
    selectComponentes,
    selectSelectedComponentIds,
    selectComponentesUI,
    selectSelectedComponentesCount,
    selectFoliosBolsas,
    selectSelectedFolioNumbers,
    selectSelectedFoliosCount,
    makeSelectIsFolioSelected,
    makeSelectAreAllFoliosSelected,
    selectBolsas,
    selectSelectedBolsas,
    selectHasFragmentedSelected,
    selectAllSelectedNotFragmented,
    selectCanRevertir,
    selectCanFragmentar,
    selectRangeFrom,
    selectRangeTo,
    selectBolsaFragmentacionParams,
    selectLoadingFragmentar,
    selectLoadingGuardar,
    selectLoadingBuscar,
    selectLoadingComponentes,
    makeSelectIsRevertirBolsaLoading,
    makeSelectIsPasarAAlmacenLoading,
};
