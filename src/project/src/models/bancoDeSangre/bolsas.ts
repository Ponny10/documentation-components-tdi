import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { _BolsaFraccionamiento } from './fragmentaciones';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';

export type _BolsaFragmentacionSearchResponse = _BolsaFraccionamiento[];

export type _BolsaFragmentacionSearchParams = {
    desde?: string;
    hasta?: string;
};

export type _FragmentarBolsasRequest = {
    componentesSelected: {
        componenteId: number;
    }[];
    folioBolsas: {
        folio: string;
    }[];
};

export type _FragmentarBolsasResponse = {
    componentes: {
        componenteId: number;
        componenteClave: string;
        volumenIdeal: number;
    }[];
    bolsas: {
        folio: string;
        componentes: {
            componenteId: number;
            anticuagulanteId: number;
            anticuagulante: string;
            fechaCaducidad: string;
        }[];
    }[];
};

export type _BolsaGrupoComponentesRequest = {
    bolsaFolio: string;
    solicitudFk: number;
};

export type _BolsaGrupoComponentesResponse = {
    componentes: _ItemCatalog[];
    sangre: {
        grupoSanguineoFk: GrupoSanguineo;
        grupoRhFk: GrupoRH;
    };
    donador: {
        donadorFk: number;
        donador: string;
    };
};
