import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from './baseCatalog';

export type _InterpretacionesTabla = _BaseCatalog & {
    interpretacionesTablaId: number;
    reglaInterpretacionFk: number;
    valorTablaReferencia: string;
};

export type _InterpretacionesTablaResponse = _BaseCatalogResponse & {
    interpretacionesTablaId: number;
    reglaInterpretacionFk: number;
    valorTablaReferencia: string;
};

export type _InterpretacionesTablaRequest = {
    reglaInterpretacionFk: number;
    valorTablaReferencia: string;
};

export type _InterpretacionesTablaState = _CatalogState<_InterpretacionesTabla> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    interpretacionesTablaCombo: _CatalogEntry | null;
    reglasInterpretacionesCombo: _CatalogEntry | null;
};

export type _ModalInterpretacionesTabla = _ModalCatalog<_InterpretacionesTabla>;

export type _FormInterpretacionesTablaProps = _FormCatalogProps<_InterpretacionesTabla>;

export type _GetInterpretacionesTablaColumnsProps = _GetCatalogColumnsProps<_InterpretacionesTabla>;
