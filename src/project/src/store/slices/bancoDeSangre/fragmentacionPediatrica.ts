import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _FragmentacionPediatricaFragmentoFinal,
    _FragmentacionPediatricaResponse,
    _FragmentacionPediatricaState,
    _FragmentacionPediatricaTree,
    _Fragmentos,
    _SearchTreeFragmentacionPediatrica,
    _SearchUnidadFRResponse,
    _RevertirFragmentacionPediatrica,
} from 'models/bancoDeSangre/fragmentacionPediatrica';

const updateTreeVolume = (
    node: _FragmentacionPediatricaTree,
    alicuotaClave: string,
    volumen: _FragmentacionPediatricaFragmentoFinal['volumen'],
): _FragmentacionPediatricaTree => ({
    ...node,
    volumen: node.clave === alicuotaClave ? volumen : node.volumen,
    children: node.children.map((child) => updateTreeVolume(child, alicuotaClave, volumen)),
});

const addTreeChildren = (
    node: _FragmentacionPediatricaTree,
    parentId: string,
    fragmentos: _Fragmentos[],
): void => {
    if (node.id === parentId) {
        node.esHoja = false;
        node.children.push(
            ...fragmentos.map(({ fragmentacionClave, volumen }) => ({
                id: fragmentacionClave,
                clave: fragmentacionClave,
                volumen,
                estatus: 1,
                esHoja: true,
                children: [],
            })),
        );
        return;
    }
    node.children.forEach((child) => addTreeChildren(child, parentId, fragmentos));
};

const removeTreeChildren = (
    node: _FragmentacionPediatricaTree,
    parentId: string,
    count: number,
): void => {
    if (node.id === parentId) {
        node.children.splice(-count);
        node.esHoja = node.children.length === 0;
        return;
    }
    node.children.forEach((child) => removeTreeChildren(child, parentId, count));
};

const initialState: _FragmentacionPediatricaState = {
    data: null,
    loading: false,
    loadingTree: false,
    pendingDivision: false,
    pendingDivisionCount: 0,
    selectedComponenteFk: null,
    selectedFragmentacion: null,
    selectedFragmentacionId: null,
    searchUnidad: {
        componentes: [],
        donador: {
            donadorFk: 0,
            donador: '',
        },
        sangre: null,
    },
};

export const fragmentacionPediatricaSlice = createSlice({
    initialState,
    name: 'fragmentacionPediatrica',
    reducers: {
        searchUnidadFragmentacionPediatrica: (state, _action: PayloadAction<string>) => {
            state.loading = true;
        },
        setSearchUnidadFragmentacionPediatrica: (
            state,
            action: PayloadAction<_SearchUnidadFRResponse>,
        ) => {
            state.searchUnidad = action.payload;
            state.loading = false;
        },
        searchTreeFragmentacionPediatrica: (
            state,
            action: PayloadAction<_SearchTreeFragmentacionPediatrica>,
        ) => {
            state.selectedComponenteFk = action.payload.componenteFk;
            state.loadingTree = true;
        },
        setTreeFragmentacionPediatrica: (
            state,
            action: PayloadAction<_FragmentacionPediatricaResponse>,
        ) => {
            state.data = action.payload;
            state.selectedFragmentacionId = action.payload.fragmentacion.tree.id;
            state.pendingDivision = false;
            state.pendingDivisionCount = 0;
            state.loading = false;
            state.loadingTree = false;
            state.selectedFragmentacion = {
                bolsaClave: state.data?.unidadClave ?? '',
                componenteFk: state.selectedComponenteFk ?? 0,
                fragmentacionPadre: {
                    folio: state.data?.fragmentacion.tree.clave,
                    volumenTotal: action.payload.volumenTotal,
                },
                fragmentos:
                    action.payload.fragmentacion.tree.children?.map(({ clave, volumen }) => ({
                        fragmentacionClave: clave,
                        volumen,
                    })) ?? [],
            };
        },
        resetComponentFk: (state) => {
            state.selectedComponenteFk = null;
        },
        dividirFragmentacionPediatrica: (state, action: PayloadAction<number>) => {
            if (
                state.pendingDivision ||
                !state.data ||
                !state.selectedFragmentacion ||
                !state.selectedFragmentacionId ||
                !Number.isInteger(action.payload) ||
                action.payload < 2
            )
                return;

            const { fragmentacionPadre, fragmentos } = state.selectedFragmentacion;
            const nextIndex = fragmentos.length;
            if (nextIndex + action.payload > 26) return;

            const volumen = Number((fragmentacionPadre.volumenTotal / action.payload).toFixed(2));
            const newFragmentos = Array.from({ length: action.payload }, (_, index) => ({
                fragmentacionClave: `${fragmentacionPadre.folio}${String.fromCharCode(65 + nextIndex + index)}`,
                volumen:
                    index === action.payload - 1
                        ? Number(
                              (
                                  fragmentacionPadre.volumenTotal -
                                  volumen * (action.payload - 1)
                              ).toFixed(2),
                          )
                        : volumen,
            }));
            fragmentos.push(...newFragmentos);
            addTreeChildren(
                state.data.fragmentacion.tree,
                state.selectedFragmentacionId,
                newFragmentos,
            );
            state.pendingDivision = true;
            state.pendingDivisionCount = newFragmentos.length;
        },
        revertirCambiosTemporales: (state) => {
            if (
                !state.pendingDivision ||
                !state.pendingDivisionCount ||
                !state.selectedFragmentacion ||
                !state.selectedFragmentacionId ||
                !state.data
            )
                return;

            state.selectedFragmentacion.fragmentos.splice(-state.pendingDivisionCount);
            removeTreeChildren(
                state.data.fragmentacion.tree,
                state.selectedFragmentacionId,
                state.pendingDivisionCount,
            );
            state.pendingDivision = false;
            state.pendingDivisionCount = 0;
        },
        setSelectedFragmentacionPediatrica: (
            state,
            action: PayloadAction<_FragmentacionPediatricaTree>,
        ) => {
            if (state.pendingDivision) return;
            state.selectedFragmentacion = {
                bolsaClave: state.data?.unidadClave ?? '',
                componenteFk: state.selectedComponenteFk ?? 0,
                fragmentacionPadre: {
                    folio: action.payload.clave,
                    volumenTotal: action.payload.volumen,
                },
                fragmentos:
                    action.payload.children?.map(({ clave, volumen }) => ({
                        fragmentacionClave: clave,
                        volumen,
                    })) ?? [],
            };
            state.selectedFragmentacionId = action.payload.id;
            state.pendingDivision = false;
            state.pendingDivisionCount = 0;
        },
        setVolumenAlicuotaFragmentacionPediatrica: (state, action: PayloadAction<_Fragmentos>) => {
            if (!state.selectedFragmentacion) return;

            const fragmento = state.selectedFragmentacion.fragmentos.find(
                ({ fragmentacionClave }) =>
                    fragmentacionClave === action.payload.fragmentacionClave,
            );

            if (fragmento) fragmento.volumen = action.payload.volumen;
            if (state.data) {
                state.data.fragmentacion.tree = updateTreeVolume(
                    state.data.fragmentacion.tree,
                    action.payload.fragmentacionClave,
                    action.payload.volumen,
                );
            }
        },
        setFragmentacionPediatricaFailed: (state) => {
            state.data = null;
            state.selectedFragmentacion = null;
            state.selectedFragmentacionId = null;
            state.loading = false;
            state.loadingTree = false;
            state.pendingDivision = false;
            state.pendingDivisionCount = 0;
        },
        clearFragmentacionPediatrica: () => initialState,

        revertirFragmentacionPediatrica: (
            state,
            _action: PayloadAction<_RevertirFragmentacionPediatrica>,
        ) => {
            state.loading = true;
        },
        guardarFragmentacionPediatrica: (state) => {
            if (state.pendingDivision) state.loading = true;
        },
        setGuardarFragmentacionPediatricaFailed: (state) => {
            state.loading = false;
        },
    },
});

export const fragmentacionPediatricaActions = fragmentacionPediatricaSlice.actions;
