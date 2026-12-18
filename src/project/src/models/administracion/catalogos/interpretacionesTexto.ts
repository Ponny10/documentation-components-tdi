import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from './baseCatalog';

export type _InterpretacionesTexto = _BaseCatalog & {
    interpretacionesTextoId: number;
    reglaInterpretacionFk: number;
    valorTextoReferencia: string;
};

export type _InterpretacionesTextoResponse = _BaseCatalogResponse & {
    interpretacionesTextoId: number;
    reglaInterpretacionFk: number;
    valorTextoReferencia: string;
};

export type _InterpretacionesTextoRequest = {
    reglaInterpretacionFk: number;
    valorTextoReferencia: string;
};

export type _InterpretacionesTextoState = _CatalogState<_InterpretacionesTexto> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    interpretacionesTextoCombo: _CatalogEntry | null;
};

export type _ModalInterpretacionesTexto = _ModalCatalog<_InterpretacionesTexto>;

export type _FormInterpretacionesTextoProps = _FormCatalogProps<_InterpretacionesTexto>;

export type _GetInterpretacionesTextoColumnsProps = _GetCatalogColumnsProps<_InterpretacionesTexto>;
