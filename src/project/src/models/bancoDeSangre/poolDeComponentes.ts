export type _PoolDetalle = {
    poolFragmentacionId: number;
    fragmentacionFk: number;
    unidad: string;
    componente: string;
    volumen: number;
    donador: string;
    grupoSanguineo?: string | null;
    grupoRh?: string | null;
    fechaExtraccion?: string | null;
    fechaCaducidad?: string | null;
};

export type _Pool = {
    poolId: number;
    clave: string;
    claveBolsa: string;
    componenteFk: number;
    componente: string;
    estatus: number;
    baja: string;
    grupoSanguineoFk?: number | null;
    grupoSanguineo?: string | null;
    grupoRhFk?: number | null;
    grupoRh?: string | null;
    fechaExtraccion?: string | null;
    fechaCaducidad?: string | null;
    totalBolsas: number;
    volumenPerdido: number;
    usuarioCreoFk?: number | null;
    usuarioCreo?: string | null;
    fechaCreo?: string | null;
    usuarioModificoFk?: number | null;
    usuarioModifico?: string | null;
    fechaModifico?: string | null;
    detalles: _PoolDetalle[];
};

export type _PoolAvailableFragmentacion = {
    fragmentacionFk: number;
    bolsaFk: number;
    unidad: string;
    componente: string;
    volumen: number;
    donador: string;
    grupoSanguineoFk?: number | null;
    grupoSanguineo?: string | null;
    grupoRhFk?: number | null;
    grupoRh?: string | null;
    fechaExtraccion?: string | null;
    fechaCaducidad?: string | null;
    reactivo?: string | null;
    descripcion: string;
};

export type _PoolDetalleForm = {
    fragmentacionFk: number;
    unidad: string;
    componente: string;
    volumen: string;
    donador: string;
    grupoSanguineo?: string | null;
    grupoRh?: string | null;
    fechaExtraccion?: string | null;
    fechaCaducidad?: string | null;
    reactivo?: string | null;
};

export type _PoolForm = {
    componenteFk: number | '';
    grupoSanguineoFk: number | '';
    grupoRhFk: number | '';
    fechaExtraccion: string;
    fechaCaducidad: string;
    usarFechaMinimaVencimiento: boolean;
    detalles: _PoolDetalleForm[];
};

export type _PoolSearchResponse = {
    data: _DataCatalog<_Pool>;
};
