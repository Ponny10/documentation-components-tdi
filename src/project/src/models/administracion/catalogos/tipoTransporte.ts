import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _TipoTransporte = _BaseCatalog & {
    tipoTransporteID: number;
    comentario: string;
};
export type _TipoTransporteResponse = _BaseCatalogResponse & {
    tipoTransporteID: number;
    comentario: string;
};

export type _TipoTransporteRequest = {
    clave: string;
    descripcion: string;
    comentario?: string;
};

export type _TipoTransporteState = _CatalogState<_TipoTransporte> & {
    tipoTransporteCombo: _CatalogEntry | null;
};

export type _ModalTipoTransporte = _ModalCatalog<_TipoTransporte>;

export type _FormTipoTransporteProps = _FormCatalogProps<_TipoTransporte>;

export type _GetTipoTransporteColumnsProps = _GetCatalogColumnsProps<_TipoTransporte>;
