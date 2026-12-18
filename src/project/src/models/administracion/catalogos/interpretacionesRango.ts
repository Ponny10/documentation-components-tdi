import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from './baseCatalog';

export type _InterpretacionesRango = _BaseCatalog & {
    interpretacionesRangoId: number;
    reglaInterpretacionFk: number;
    valorMinimoReferencia: number;
    valorMaximoReferencia: number;
    valorMinimoGrisReferencia: number;
    valorMaximoGrisReferencia: number;
};

export type _InterpretacionesRangoResponse = _BaseCatalogResponse & {
    interpretacionesRangoId: number;
    reglaInterpretacionFk: number;
    valorMinimoReferencia: number;
    valorMaximoReferencia: number;
    valorMinimoGrisReferencia: number;
    valorMaximoGrisReferencia: number;
};

export type _InterpretacionesRangoRequest = {
    reglaInterpretacionFk: number;
    valorMinimoReferencia: number;
    valorMaximoReferencia: number;
    valorMinimoGrisReferencia: number;
    valorMaximoGrisReferencia: number;
};

export type _InterpretacionesRangoState = _CatalogState<_InterpretacionesRango> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    interpretacionesRangoCombo: _CatalogEntry | null;
};

export type _ModalInterpretacionesRango = _ModalCatalog<_InterpretacionesRango>;

export type _FormInterpretacionesRangoProps = _FormCatalogProps<_InterpretacionesRango>;

export type _GetInterpretacionesRangoColumnsProps = _GetCatalogColumnsProps<_InterpretacionesRango>;
