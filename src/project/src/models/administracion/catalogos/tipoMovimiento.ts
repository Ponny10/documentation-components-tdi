import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _TipoMovimiento = _BaseCatalog & {
    tipoMovimientoId: number;
    entrada: boolean;
    activo: boolean;
};

export type _TipoMovimientoResponse = _BaseCatalogResponse & {
    tipoMovimientoId: number;
    entrada: boolean;
    activo: boolean;
};

export type _TipoMovimientoRequest = {
    clave: string;
    descripcion: string;
    entrada: boolean;
    activo: boolean;
};

export type _TipoMovimientoState = _CatalogState<_TipoMovimiento> & {
    tiposMovimientosCombo: _CatalogEntry | null;
};

export type _ModalTipoMovimiento = _ModalCatalog<_TipoMovimiento>;

export type _FormTipoMovimientoProps = _FormCatalogProps<_TipoMovimiento>;

export type _GetTipoMovimientoColumnsProps = _GetCatalogColumnsProps<_TipoMovimiento>;
