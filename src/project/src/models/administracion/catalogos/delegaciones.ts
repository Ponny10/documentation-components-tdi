import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Delegacion = _BaseCatalog & {
    delegacionId: number;
    prei: string;
};

export type _DelegacionResponse = _BaseCatalogResponse & {
    delegacionId: number;
    prei: string;
};

export type _DelegacionRequest = {
    clave: string;
    descripcion: string;
    prei: string;
};

export type _DelegacionState = _CatalogState<_Delegacion> & {
    delegacionCombo: _CatalogEntry | null;
};

export type _ModalDelegacion = _ModalCatalog<_Delegacion>;

export type _FormDelegacionProps = _FormCatalogProps<_Delegacion>;

export type _GetDelegacionColumnsProps = _GetCatalogColumnsProps<_Delegacion>;
