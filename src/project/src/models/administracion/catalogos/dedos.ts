import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Dedo = Omit<_BaseCatalog, 'clave'> & {
    dedoId: number;
};

export type _DedoResponse = _BaseCatalogResponse & {
    dedoId: number;
};

export type _DedoRequest = {
    descripcion: string;
};

export type _DedoState = _CatalogState<_Dedo> & {
    dedosCombo: _ItemCatalog[];
};

export type _ModalDedo = _ModalCatalog<_Dedo>;

export type _FormDedoProps = _FormCatalogProps<_Dedo>;

export type _GetDedoColumnsProps = _GetCatalogColumnsProps<_Dedo>;
