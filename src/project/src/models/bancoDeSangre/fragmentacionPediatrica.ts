import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

export type _Sangre = {
    grupoSanguineoFk: GrupoSanguineo;
    grupoRhFk: GrupoRH;
};

type _Donador = {
    donadorFk: number;
    donador: string;
};

export type _SearchUnidadFRResponse = {
    componentes: _ItemCatalog[];
    donador: _Donador;
    sangre: _Sangre | null;
};

export type _SearchTreeFragmentacionPediatrica = {
    folioBolsa: string;
    componenteFk: number;
};

export type _FragmentacionPadre = {
    folio: string;
    volumenTotal: number;
};

export type _Fragmentos = {
    fragmentacionClave: string;
    volumen: number;
};

export type _DividirFragmentacionPediatrica = {
    bolsaClave: string;
    componenteFk: number;
    fragmentacionPadre: _FragmentacionPadre;
    fragmentos: _Fragmentos[];
};

export type _GuardarFragmentacionPediatrica = {
    componentefK: number;
    fragmentacionPadre: {
        folio: string;
        volumenTotal: number;
    };
    fragmentos: _FragmentacionPediatricaFragmentoFinal[];
    unidadClave: string;
};

export type _FragmentacionPediatricaTree = {
    id: string;
    clave: string;
    volumen: number;
    estatus: number;
    esHoja: boolean;
    children: _FragmentacionPediatricaTree[];
};

export type _FragmentacionPediatricaFragmentoFinal = {
    alicuotaClave: string;
    volumen: number;
};

export type _RevertirFragmentacionPediatrica = {
    componenteFk: number;
    fragmentacionPadreFolio: string;
};

export type _FragmentacionPediatricaResponse = {
    unidadClave: string;
    volumenTotal: number;
    fragmentacion: {
        tree: _FragmentacionPediatricaTree;
    };
};

export type _FragmentacionPediatricaState = {
    data: _FragmentacionPediatricaResponse | null;
    loading: boolean;
    loadingTree: boolean;
    pendingDivision: boolean;
    pendingDivisionCount: number;
    searchUnidad: _SearchUnidadFRResponse;
    selectedFragmentacion: _DividirFragmentacionPediatrica | null;
    selectedComponenteFk: number | null;
    selectedFragmentacionId: string | null;
};
