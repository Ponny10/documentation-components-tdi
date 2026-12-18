import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Sexo = _BaseCatalog & {
    sexoId: number;
};

export type _SexoResponse = _BaseCatalogResponse & {
    sexoId: number;
};

export type _SexoRequest = {
    clave: string;
    descripcion: string;
};

export type _SexoState = _CatalogState<_Sexo> & {
    sexoCombo: _CatalogEntry | null;
    sexoList: _ItemCatalog[];
};

export type _ModalSexo = _ModalCatalog<_Sexo>;

export type _FormSexoProps = _FormCatalogProps<_Sexo>;

export type _GetSexoColumnsProps = _GetCatalogColumnsProps<_Sexo>;
