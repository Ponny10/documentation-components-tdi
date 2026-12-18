import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Cajon = _BaseCatalog & {
    tanqueCajonId: number;
    tanqueFk: number;
    tanque: string;
};

export type _CajonResponse = _BaseCatalogResponse & {
    cajonId: number;
};

export type _CajonSearchResponse = {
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

export type _CajonRequest = {
    clave: string;
    descripcion: string;
};

export type _CajonState = _CatalogState<_Cajon> & {
    cajonCombo: _CatalogEntry | null;
    cajonesList: _ItemCatalog[];
};

export type _GetCajonColumnsProps = _GetCatalogColumnsProps<_Cajon>;

export type _ModalCajon = _ModalCatalog<_Cajon>;

export type _FormCajonProps = _FormCatalogProps<_Cajon>;
