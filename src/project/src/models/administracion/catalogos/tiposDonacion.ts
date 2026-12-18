import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _TipoDonacion = _BaseCatalog & {
    tipoDonacionId: number;
};

export type _TipoDonacionResponse = _BaseCatalogResponse & {
    tipoDonacionId: number;
};

export type _TipoDonacionRequest = {
    clave: string;
    descripcion: string;
};

export type _TipoDonacionState = _CatalogState<_TipoDonacion> & {
    tipoDonacionCombo: _CatalogEntry | null;
};

export type _ModalTipoDonacion = _ModalCatalog<_TipoDonacion>;

export type _FormTipoDonacionProps = _FormCatalogProps<_TipoDonacion>;

export type _GetTipoDonacionColumnsProps = _GetCatalogColumnsProps<_TipoDonacion>;
