import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Municipio = _BaseCatalog & {
    estado: string;
    estadoId: number;
    municipioId: number;
    nombre: string;
};

export type _MunicipioResponse = _BaseCatalogResponse & {
    estado: string;
    estadoFk: number;
    municipioId: number;
    nombre: string;
};

export type _MunicipioRequest = {
    clave: string;
    nombre: string;
    estadoFk: number;
};

export type _MunicipioState = _CatalogState<_Municipio> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    municipioCombo: _CatalogEntry | null;
};

export type _ModalMunicipio = _ModalCatalog<_Municipio>;

export type _FormMunicipioProps = _FormCatalogProps<_Municipio>;

export type _GetMunicipioColumnsProps = _GetCatalogColumnsProps<_Municipio>;

export type _StateRequestParamsSearch = _RequestParamsSearch & {
    estadoId: number;
};
