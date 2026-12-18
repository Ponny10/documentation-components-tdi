import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Exploracion = _BaseCatalog & {
    exploracionId: number;
    tipoExploracionFk: number;
    tipoExploracion: string;
    orden: number;
    activa: boolean;
};

export type _ExploracionResponse = _BaseCatalogResponse & {
    exploracionId: number;
    tipoExploracionFk: number;
    tipoExploracion: string;
    orden: number;
    activa: boolean;
};

export type _ExploracionRequest = {
    clave: string;
    descripcion: string;
    orden: number;
    activa: boolean;
    tipoExploracionFk: number;
};

export type _ExploracionState = _CatalogState<_Exploracion> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalExploracion = _ModalCatalog<_Exploracion>;

export type _FormExploracionProps = _FormCatalogProps<_Exploracion>;

export type _GetExploracionColumnsProps = _GetCatalogColumnsProps<_Exploracion>;
