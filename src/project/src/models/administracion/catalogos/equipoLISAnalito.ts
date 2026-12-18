import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _EquipoLISAnalito = _BaseCatalog & {
    analito: string;
    analitoFk: number;
    enviarAnalizador: boolean;
    equipoAnalito: string;
    equipoLIS: string;
    equipoLISAnalitoId: number;
    equipoLISFk: number;
    equipoMuestra: string;
};

export type _EquipoLISAnalitoResponse = _BaseCatalogResponse & {
    analito: string;
    analitoFk: number;
    enviarAnalizador: boolean;
    equipoAnalito: string;
    equipoLIS: string;
    equipoLISAnalitoId: number;
    equipoLISFk: number;
    equipoMuestra: string;
};

export type _EquipoLISAnalitoRequest = {
    analitoFk: number;
    enviarAnalizador: boolean;
    equipoAnalito: string;
    equipoLISFk: number;
    equipoMuestra: string;
};

export type _EquipoLISAnalitoState = _CatalogState<_EquipoLISAnalito> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalEquipoLISAnalito = _ModalCatalog<_EquipoLISAnalito>;

export type _FormEquipoLISAnalitoProps = _FormCatalogProps<_EquipoLISAnalito>;

export type _GetEquipoLISAnalitoColumnsProps = _GetCatalogColumnsProps<_EquipoLISAnalito>;
