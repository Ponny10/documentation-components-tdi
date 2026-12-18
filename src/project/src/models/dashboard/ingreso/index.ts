import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { _ReportsAvailablesResponse } from 'models/general/reports';

export type _RequestIngreso = {
    page: number;
    pageSize: number;
    fechaInicio?: string | null;
    fechaFin?: string | null;
    search?: string | null;
    abo?: string;
    rh?: string;
};

export type _IngresoFilters = {
    fechaInicio: Date | null;
    fechaFin: Date | null;
    search?: string;
    abo?: string;
    rh?: string;
};
export type _ResponseApiIngreso = {
    data: _DataIngreso;
    metadata: _Metadata;
};

export type _ResponseApiIngresoApi = {
    data: _DataIngresoApi;
    metadata: _Metadata;
};

export type _DataIngreso = {
    info: _PaginationInfo;
    results: _IngresoDashboard[];
};

export type _DataIngresoApi = {
    info: _PaginationInfo;
    results: _IngresoDashboardApi[];
};

export type _IngresoDashboard = {
    bolsa: string | null;
    bolsaDescartada?: boolean;
    externo: boolean;
    puestoSangrado: boolean;
    unidadConAutoexclusion: boolean;
    donadorFk?: number | null;
    donador: string;
    gpoSang: string;
    grupoSanguineoFk: GrupoSanguineo | null;
    grupoRhFk: GrupoRH | null;
    fraccionado: boolean | null;
    estatusBolsa?: string | null;
    tipoDonacion: string;
    tipoExtraccion: string;
    pacienteFk?: number | null;
    paciente: string;
    parentescoFk?: number | null;
    parentesco: string;
    motivoRechazoFk?: number | null;
    motivoRechazo: string;
    complemento: string;
    bolsaId?: number | null;
    clave: string;
    colorHexHB: string;
    colorHexHTO: string;
    colorHexLEU: string;
    colorHexLINFO: string;
    colorHexPLT: string;
    comentarios: string;
    diasRechazo: number | null;
    estatusIngreso: string;
    estatusIngresoFk: number;
    estatusDonacion: string;
    estatusDonador: string;
    fechaCreo?: string | null;
    fechaModifico?: string | null;
    hb: string;
    hto: string;
    ingresoId: number;
    leu: string;
    linfo: string;
    plt: string;
    unidadesLaboratorioProcesadas: boolean;
    usuarioCreo?: string | null;
    usuarioCreoFk?: number | null;
    usuarioModifico?: string | null;
    usuarioModificoFk?: number | null;
};

export type _IngresoDashboardApi = Omit<_IngresoDashboard, 'fechaCreo' | 'fechaModifico'> & {
    fechaCreo?: string | null;
    fechaModifico?: string | null;
};

export type _BolsaDashboard = {
    bolsaId: number;
    clave: string;
    ingresoClave: string;
    ordenClave?: string | null;
    estatus: number;
    doblePuncion: boolean;
    motivoSalidaFk?: number | null;
    motivoSalida: string;
    puestoFk?: number | null;
    puesto: string;
    anticoagulanteFk?: number | null;
    anticoagulante: string;
    eventoAdversoFk?: number | null;
    eventoAdverso: string;
    tipoBolsaFk?: number | null;
    tipoBolsa: string;
    usuarioFk?: number | null;
    usuario: string;
    fechaInicio?: string | null;
    fechaFin?: string | null;
    brazo?: number | null;
    inspeccion?: number | null;
    tolerancia?: number | null;
    dificultad?: boolean | null;
    comentarios?: string | null;
    rechazoComplemento?: string | null;
    fechaEfectiva?: string | null;
    fechaProcesamiento?: string | null;
    volumenFinal?: number | null;
    check?: boolean | null;
    combinada: boolean;
    ingresoFk?: number | null;
    ingreso: string;
};

export type _IngresoState = {
    response: _ResponseApiIngreso;
    orderColumns: _OrderColumns[];
    reportsAvailables: _ReportsAvailablesResponse;
    reportsDonadorAvailables: _ReportsAvailablesResponse;
    loading: boolean;
};
