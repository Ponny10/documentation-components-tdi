export type _TransaccionDetalle = {
    transaccionDetalleId: number;
    clave: string;
    articuloFk: number;
    articulo: string;
    almacenFk?: number | null;
    almacen?: string | null;
    lote?: string | null;
    cantidad: number;
    caducidad?: string | null;
};

export type _Transaccion = {
    transaccionId: number;
    tipoMovimientoFk: number;
    tipoMovimiento: string;
    entrada: boolean;
    aplicado: boolean;
    comentario?: string | null;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    totalDetalles: number;
    totalCantidad: number;
    detalles: _TransaccionDetalle[];
};

export type _TransaccionDetalleCreate = {
    articuloFk: number | '';
    almacenFk?: number | '' | null;
    lote?: string;
    cantidad: number;
    caducidad?: string;
};

export type _TransaccionCreate = {
    tipoMovimientoFk: number | '';
    aplicado: boolean;
    comentario?: string;
    detalles: _TransaccionDetalleCreate[];
};

export type _TransaccionSearchResponse = {
    data: _DataCatalog<_Transaccion>;
};
