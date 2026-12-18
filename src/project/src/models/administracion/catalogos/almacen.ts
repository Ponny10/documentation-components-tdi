import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Almacen = _BaseCatalog & {
    almacenId: number;
    activo: boolean;
    ubicacion: string;
};

export type _AlmacenResponse = _BaseCatalogResponse & {
    almacenId: number;
    activo: boolean;
    ubicacion: string;
};

export type _AlmacenRequest = {
    activo?: boolean;
    descripcion: string;
    ubicacion: string;
};

export type _AlmacenState = _CatalogState<_Almacen>;

export type _ModalAlmacen = _ModalCatalog<_Almacen>;

export type _FormAlmacenProps = _FormCatalogProps<_Almacen>;

export type _GetAlmacenColumnsProps = _GetCatalogColumnsProps<_Almacen>;
