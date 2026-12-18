import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _TipoExtraccion = _BaseCatalog & {
    tipoExtraccionId: number;
    serologiaPrevia: boolean;
    confirmarBolsa: boolean;
    cantidadAñoMasculino?: number;
    cantidadAñoFemenino?: number;
};
export type _TipoExtraccionResponse = _BaseCatalogResponse & {
    tipoExtraccionId: number;
    serologiaPrevia: boolean;
    confirmarBolsa: boolean;
    cantidadAñoMasculino?: number;
    cantidadAñoFemenino?: number;
};

export type _TipoExtraccionRequest = {
    clave: string;
    descripcion: string;
    serologiaPrevia: boolean;
    confirmarBolsa: boolean;
    cantidadAñoMasculino?: number;
    cantidadAñoFemenino?: number;
};

export type _TipoExtraccionState = _CatalogState<_TipoExtraccion> & {
    tipoExtraccionCombo: _CatalogEntry | null;
};

export type _ModalTipoExtraccion = _ModalCatalog<_TipoExtraccion>;

export type _FormTipoExtraccionProps = _FormCatalogProps<_TipoExtraccion>;

export type _GetTipoExtraccionColumnsProps = _GetCatalogColumnsProps<_TipoExtraccion>;
