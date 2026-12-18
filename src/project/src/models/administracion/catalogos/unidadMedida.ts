import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _UnidadMedida = _BaseCatalog & {
    unidadMedidaId: number;
    clave: string;
    descripcion: string;
    simbolo: string;
};
export type _UnidadMedidaResponse = _BaseCatalogResponse & {
    unidadMedidaId: number;
    clave: string;
    descripcion: string;
    simbolo: string;
};
export type _UnidadMedidaRequest = {
    clave: string;
    descripcion: string;
    simbolo: string;
};

export type _UnidadMedidaState = _CatalogState<_UnidadMedida> & {
    unidadMedidas: _CatalogEntry | null;
};

export type _ModalUnidadMedida = _ModalCatalog<_UnidadMedida>;

export type _FormUnidadMedidaProps = _FormCatalogProps<_UnidadMedida>;

export type _GetUnidadMedidaColumnsProps = _GetCatalogColumnsProps<_UnidadMedida>;
