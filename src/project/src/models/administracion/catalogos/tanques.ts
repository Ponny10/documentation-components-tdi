import type {
    _BaseCatalog,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _TanqueCajon = Omit<_BaseCatalog, 'descripcion' | 'idUsuarioModifico'> & {
    tanqueCajonId: number;
    tanqueFk: number;
    tanque: string;
    idUsuarioModifico: number | null;
};

export type _Tanque = Omit<_BaseCatalog, 'idUsuarioModifico'> & {
    tanqueId: number;
    activo: boolean;
    tanquesCajones: _TanqueCajon[];
    idUsuarioModifico: number | null;
};

export type _TanqueResponse = {
    tanqueId: number;
    clave: string;
    descripcion: string;
    activo: boolean;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _TanqueCajonResponse = {
    tanqueCajonId: number;
    tanqueFk: number;
    tanque: string;
    clave: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _TanqueCompleteResponse = {
    tanque: _TanqueResponse;
    tanquesCajones: _TanqueCajonResponse[];
};

export type _TanqueRequest = {
    clave: string;
    descripcion: string;
    activo: boolean;
    cajones: string[];
};

export type _TanqueState = _CatalogState<_Tanque> & {
    saveSucceeded: boolean;
    selectedTanque: _Tanque | null;
    tanqueCombo: _CatalogEntry | null;
    tanquesCajones: string[];
    tanquesList: _ItemCatalog[];
};

export type _GetTanqueColumnsProps = _GetCatalogColumnsProps<_Tanque>;

export type _ModalTanque = _ModalCatalog<_Tanque>;

export type _FormTanqueProps = _FormCatalogProps<_Tanque>;
