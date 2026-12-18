import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Devoluciones = _BaseCatalog & {
    devolucionId: number;
};
export type _DevolucionesResponse = _BaseCatalogResponse & {
    devolucionId: number;
};

export type _DevolucionesRequest = {
    clave: string;
    descripcion: string;
};

export type _DevolucionesState = _CatalogState<_Devoluciones>;

export type _ModalDevoluciones = _ModalCatalog<_Devoluciones>;

export type _FormDevolucionesProps = _FormCatalogProps<_Devoluciones>;

export type _GetDevolucionesColumnsProps = _GetCatalogColumnsProps<_Devoluciones>;
