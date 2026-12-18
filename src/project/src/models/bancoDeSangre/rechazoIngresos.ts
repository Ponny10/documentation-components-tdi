export type _RechazoIngresoDetalle = {
    ingresoRechazoId: number;
    ingresoFk: number;
    ingresoClave: string;
    donador: string;
    paciente?: string | null;
    motivoRechazoFk?: number | null;
    motivoRechazo?: string | null;
    complemento?: string | null;
};

export type _RechazoIngreso = {
    numPaso: string;
    totalIngresos: number;
    usuarioCreo: string;
    usuarioCreoFk: number;
    fechaCreo: string;
    motivoRechazo?: string | null;
    detalles: _RechazoIngresoDetalle[];
};

export type _RechazoIngresoAvailableItem = {
    ingresoFk: number;
    clave: string;
    donador: string;
    paciente?: string | null;
    grupoSanguineo?: string | null;
    grupoRh?: string | null;
    descripcion: string;
};

export type _RechazoIngresoDetalleForm = {
    ingresoFk: number;
    clave: string;
    donador: string;
    paciente: string;
    grupo: string;
};

export type _RechazoIngresoForm = {
    motivoRechazoFk: number | '';
    complemento: string;
    detalles: _RechazoIngresoDetalleForm[];
};

export type _RechazoIngresoCreateRequest = {
    motivoRechazoFk: number;
    complemento: string | null;
    detalles: { ingresoFk: number }[];
};

export type _RechazoIngresoSearchResponse = {
    data: _DataCatalog<_RechazoIngreso>;
};
