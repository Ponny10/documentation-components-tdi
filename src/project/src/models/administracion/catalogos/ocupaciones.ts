import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Ocupacion = _BaseCatalog & {
    ocupacionId: number;
};

export type _OcupacionResponse = _BaseCatalogResponse & {
    ocupacionId: number;
};

export type _OcupacionRequest = {
    clave: string;
    descripcion: string;
};

export type _OcupacionState = _CatalogState<_Ocupacion> & {
    ocupacionesCombo: _CatalogEntry | null;
};

export type _ModalOcupacion = _ModalCatalog<_Ocupacion>;

export type _FormOcupacionProps = _FormCatalogProps<_Ocupacion>;

export type _GetOcupacionColumnsProps = _GetCatalogColumnsProps<_Ocupacion>;
