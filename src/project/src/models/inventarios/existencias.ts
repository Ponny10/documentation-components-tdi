export type _Existencia = {
    lote?: string | null;
    cantidad: number;
    usosRestantes: number;
    caducidad?: string | null;
    articuloId: number;
    articulo: string;
    almacenId?: number | null;
    almacen?: string | null;
    usuarioAlta: string;
    fechaAlta?: string | null;
    usuarioModifico?: string | null;
    fechaModifico?: string | null;
    minimoExistencia?: number | null;
    estaCaduco: boolean;
    bajoMinimo: boolean;
};

export type _ExistenciaSearchResponse = {
    data: _DataCatalog<_Existencia>;
};

export type _BajaMermaRequest = {
    lote?: string | null;
    articuloId: number;
    almacenId?: number | null;
    caducidad?: string | null;
};
