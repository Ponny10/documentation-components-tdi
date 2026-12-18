import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Estado = _BaseCatalog & {
    estadoId: number;
    nombre: string;
    paisId: number | null;
    pais: string;
};

export type _EstadoResponse = _BaseCatalogResponse & {
    estadoId: number;
    nombre: string;
    paisFk: number;
    pais: string;
};

export type _EstadoRequest = {
    clave: string;
    nombre: string;
    paisFk: number;
};

export type _EstadoState = _CatalogState<_Estado> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    estadoCombo: _CatalogEntry | null;
};

export type _ModalEstado = _ModalCatalog<_Estado>;

export type _FormEstadoProps = _FormCatalogProps<_Estado>;

export type _GetEstadoColumnsProps = _GetCatalogColumnsProps<_Estado>;

export type _StateRequestParamsSearch = _RequestParamsSearch & {
    paisId: number;
};
