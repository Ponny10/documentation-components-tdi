import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Mascara = _BaseCatalog & {
    mascaraId: number;
    longitud: number;
    mascaraDetalles?: _MascaraDetalle[];
};

export type _MascaraResponse = _BaseCatalogResponse & {
    mascaraId: number;
    longitud: number;
    mascaraDetalles?: _MascaraDetalleResponse[];
};

export type _MascaraRequest = {
    clave: string;
    descripcion: string;
    longitud: number;
};

export type _MascaraDetalle = {
    mascaraDetalleId?: number;
    orden: number;
    mascaraFk: number;
    controlMascaraFk: number;
    controlMascara?: string | null;
};

export type _MascaraDetalleResponse = {
    mascaraDetalleId?: number;
    orden: number;
    mascaraFk: number;
    controlMascaraFk: number;
    controlMascara?: string | null;
};

export type _MascaraDetalleRequest = {
    orden: number;
    mascaraFk?: string | null;
    controlMascaraFk: number;
};

export type _MascaraState = _CatalogState<_Mascara>;
export type _ModalMascara = _ModalCatalog<_Mascara>;
export type _FormMascaraProps = _FormCatalogProps<_Mascara>;
export type _GetMascaraColumnsProps = _GetCatalogColumnsProps<_Mascara>;
