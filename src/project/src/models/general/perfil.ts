import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _ModalCatalog,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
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

export type _PerfilState = _CatalogState<_Perfil> & {
    perfilCombo: _ItemCatalog[] | null;
};

export type _ModalPerfil = _ModalCatalog<_Perfil>;

export type _FormPerfilnProps = _FormCatalogProps<_Perfil>;

export type _GetPerfilColumnsProps = _GetCatalogColumnsProps<_Perfil>;
