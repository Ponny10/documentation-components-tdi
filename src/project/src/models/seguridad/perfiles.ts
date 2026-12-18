import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _Perfil = _BaseCatalog & {
    perfilId: number;
};

export type _PerfilResponse = _BaseCatalogResponse & {
    perfilId: number;
};

export type _PerfilRequest = {
    clave: string;
    descripcion: string;
};

export type _PerfilState = _CatalogState<_Perfil>;

export type _ModalPerfil = _ModalCatalog<_Perfil>;

export type _FormPerfilProps = _FormCatalogProps<_Perfil>;

export type _GetPerfilColumnsProps = _GetCatalogColumnsProps<_Perfil>;
