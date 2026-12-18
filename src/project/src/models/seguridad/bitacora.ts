import type {
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _Bitacora = {
    bitacoraId: number;
    endpoint: string;
    fechaCreo: string;
    idTipoMovimiento: number;
    idUsuarioCreo: number;
    idVista: number;
    metodoHttp: string;
    tipoMovimiento: string;
    usuarioCreo: string;
    vista: string;
};

export type _BitacoraDetalle = _Bitacora & {
    valoresNuevos: string;
    valoresPrevios: string;
};

export type _BitacoraResponse = {
    bitacoraId: number;
    endpoint: string;
    fechaCreo: string;
    metodoHttp: string;
    tipoMovimiento: string;
    tipoMovimientoFk: number;
    usuarioCreo: string;
    usuarioCreoFk: number;
    vista: string;
    vistaFk: number;
};

export type _BitacoraDetalleResponse = _BitacoraResponse & {
    valoresNuevos: string;
    valoresPrevios: string;
};

export type _BitacoraRequest = {
    nombreVista: string;
    fechaInicio: string;
    fechaFinal: string;
    tipoMovimientoFk: number;
    nombreUsuario: string;
};

export type _BitacoraState = _CatalogState<_Bitacora> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    bitacora: _BitacoraDetalle | null;
};

export type _ModalBitacora = _ModalCatalog<_Bitacora>;

export type _FormBitacoraProps = _FormCatalogProps<_BitacoraRequest>;

export type _GetBitacoraColumns = _GetCatalogColumnsProps<_Bitacora>;
