import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Indicacion = _BaseCatalog & {
    indicacionId: number;
};
export type _IndicacionResponse = _BaseCatalogResponse & {
    indicacionId: number;
};

export type _IndicacionRequest = {
    descripcion: string;
};
export type _IndicacionState = _CatalogState<_Indicacion> & {
    indicacionesCombo: _CatalogEntry | null;
};

export type _ModalIndicacion = _ModalCatalog<_Indicacion>;

export type _FormIndicacionProps = _FormCatalogProps<_Indicacion>;

export type _GetIndicacionColumnsProps = _GetCatalogColumnsProps<_Indicacion>;
