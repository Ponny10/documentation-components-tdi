import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Conector = _BaseCatalog & {
    conectorID: number;
    direccion: string;
    servicio: string;
    puerto?: number;
    credenciales: boolean;
    usuario: string;
    contraseña: string;
};

export type _ConectorResponse = _BaseCatalogResponse & {
    conectorID: number;
    direccion: string;
    servicio: string;
    puerto?: number;
    credenciales: boolean;
    usuario: string;
    contraseña: string;
};

export type _ConectorRequest = {
    clave: string;
    direccion: string;
    servicio: string;
    puerto?: number;
    credenciales: boolean;
    usuario?: string;
    contraseña?: string;
};

export type _ConectorState = _CatalogState<_Conector>;

export type _ModalConector = _ModalCatalog<_Conector>;

export type _FormConectorProps = _FormCatalogProps<_Conector>;

export type _GetConectorColumnsProps = _GetCatalogColumnsProps<_Conector>;
