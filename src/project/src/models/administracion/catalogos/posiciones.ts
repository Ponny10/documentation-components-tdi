import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Posicion = _BaseCatalog & {
    rackPosicionId: number;
    rackFk: number;
    rack: string;
};

export type _PosicionResponse = _BaseCatalogResponse & {
    rackPosicionId: number;
    rackFk: number;
    rack: string;
};

export type _PosicionRequest = {
    clave: string;
    descripcion: string;
};

export type _PosicionState = _CatalogState<_Posicion>;

export type _GetPosicionColumnsProps = _GetCatalogColumnsProps<_Posicion>;

export type _ModalPosicion = _ModalCatalog<_Posicion>;

export type _FormPosicionProps = _FormCatalogProps<_Posicion>;
