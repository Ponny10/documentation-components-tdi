import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Pais = _BaseCatalog & {
    paisId: number;
    nombre: string;
};

export type _PaisResponse = _BaseCatalogResponse & {
    paisId: number;
    nombre: string;
};

export type _PaisRequest = {
    clave: string;
    nombre: string;
};

export type _PaisState = _CatalogState<_Pais> & {
    paisCombo: _CatalogEntry | null;
};

export type _ModalPais = _ModalCatalog<_Pais>;

export type _FormPaisProps = _FormCatalogProps<_Pais>;

export type _GetPaisColumnsProps = _GetCatalogColumnsProps<_Pais>;
