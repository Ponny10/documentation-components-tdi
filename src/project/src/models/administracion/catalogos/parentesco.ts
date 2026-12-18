import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Parentesco = _BaseCatalog & {
    parentescoId: number;
};
export type _ParentescoResponse = _BaseCatalogResponse & {
    parentescoId: number;
};

export type _ParentescoRequest = {
    clave: string;
    descripcion: string;
};
export type _ParentescoState = _CatalogState<_Parentesco> & {
    parentescosCombo: _CatalogEntry | null;
};

export type _ModalParentesco = _ModalCatalog<_Parentesco>;

export type _FormParentescoProps = _FormCatalogProps<_Parentesco>;

export type _GetParentescoColumnsProps = _GetCatalogColumnsProps<_Parentesco>;
