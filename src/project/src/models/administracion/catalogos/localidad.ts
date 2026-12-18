import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Localidad = _BaseCatalog & {
    idLocalidad: number;
    idMunicipio: number;
    municipio: string;
    nombre: string;
};

export type _LocalidadResponse = _BaseCatalogResponse & {
    localidadId: number;
    municipio: string;
    municipioFk: number;
    nombre: string;
};

export type _LocalidadesRequest = {
    clave: string;
    nombre: string;
    municipioFk: number;
};

export type _LocalidadState = _CatalogState<_Localidad> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    localidadesCombo: _CatalogEntry | null;
};

export type _ModalLocalidad = _ModalCatalog<_Localidad>;

export type _FormLocalidadProps = _FormCatalogProps<_Localidad>;

export type _GetLocalidadColumnsProps = _GetCatalogColumnsProps<_Localidad>;

export type _StateRequestParamsSearch = _RequestParamsSearch & {
    municipioId: number;
};
