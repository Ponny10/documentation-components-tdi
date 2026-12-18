import type { _Option } from 'models/components/select';
import type { _SolicitudRow } from 'models/dashboard/solicitud';

export type _SolicitudProcesamientoTipo = 'lavado' | 'reconstituido' | 'irradiacion' | '';

export type _SolicitudProcesamientoLavado = {
    solicitudProcesamientoEspecializadoLavadoId?: number;
    motivoSolicitud: string;
    fragmentacionFk: number;
    fragmentacionClave?: string | null;
    fragmentacionBolsaClave?: string | null;
    fragmentacionComponente?: string | null;
    numeroLavados: number;
    lavadoFinalInvertido: boolean;
    fragmentacionResultadoFk?: number | null;
    fragmentacionResultadoClave?: string | null;
    fragmentacionResultadoBolsaClave?: string | null;
    fragmentacionResultadoComponente?: string | null;
};

export type _SolicitudProcesamientoReconstituido = {
    solicitudProcesamientoEspecializadoReconstituidoId?: number;
    motivoSolicitud: string;
    horaEntregaFraccionamiento?: string | null;
    grupoSanguineoMadreFk?: number | null;
    grupoRhMadreFk?: number | null;
    grupoSanguineoHijoFk?: number | null;
    grupoRhHijoFk?: number | null;
    paqueteFragmentacionFk: number;
    paqueteFragmentacionClave?: string | null;
    paqueteBolsaClave?: string | null;
    paqueteComponente?: string | null;
    plasmaFragmentacionFk: number;
    plasmaFragmentacionClave?: string | null;
    plasmaBolsaClave?: string | null;
    plasmaComponente?: string | null;
    sangreReconstituidaFk?: number | null;
    sangreReconstituida?: string | null;
};

export type _SolicitudProcesamientoIrradiacion = {
    solicitudProcesamientoEspecializadoIrradiacionId?: number;
    fragmentacionFk: number;
    fragmentacionClave?: string | null;
    fragmentacionBolsaClave?: string | null;
    fragmentacionComponente?: string | null;
    componenteFk: number;
    componenteClave?: string | null;
    componente?: string | null;
    fechaHoraEntregaIrradiacion?: string | null;
    usuarioRecibeIrradiacionFk?: number | null;
    otraIndicacion?: string | null;
    fragmentacionResultadoFk?: number | null;
    fragmentacionResultadoClave?: string | null;
    fragmentacionResultadoBolsaClave?: string | null;
    fragmentacionResultadoComponente?: string | null;
    indicaciones?: _ItemCatalog[];
    indicacionesIrradiacionFks?: number[];
};

export type _SolicitudProcesamientoEspecializado = {
    solicitudProcesamientoEspecializadoId: number;
    solicitudFk: number;
    clave: string;
    procedimientoFk: number;
    procedimiento: string;
    fechaHoraSolicitud: string;
    observaciones?: string | null;
    estatusSolicitudProcesamientoEspecializadoFk: number;
    estatus: string;
    medicoValidaBancoFk?: number | null;
    fechaHoraValidacion?: string | null;
    lavado?: _SolicitudProcesamientoLavado | null;
    reconstituido?: _SolicitudProcesamientoReconstituido | null;
    irradiacion?: _SolicitudProcesamientoIrradiacion | null;
    usuarioCreo?: string | null;
    fechaCreo?: string | null;
    usuarioModifico?: string | null;
    fechaModifico?: string | null;
};

export type _SolicitudProcesamientoLavadoCreateRequest = Pick<
    _SolicitudProcesamientoLavado,
    'motivoSolicitud' | 'fragmentacionFk' | 'numeroLavados' | 'lavadoFinalInvertido'
>;

export type _SolicitudProcesamientoReconstituidoCreateRequest = Pick<
    _SolicitudProcesamientoReconstituido,
    | 'motivoSolicitud'
    | 'horaEntregaFraccionamiento'
    | 'grupoSanguineoMadreFk'
    | 'grupoRhMadreFk'
    | 'grupoSanguineoHijoFk'
    | 'grupoRhHijoFk'
    | 'paqueteFragmentacionFk'
    | 'plasmaFragmentacionFk'
>;

export type _SolicitudProcesamientoIrradiacionCreateRequest = Pick<
    _SolicitudProcesamientoIrradiacion,
    | 'fragmentacionFk'
    | 'componenteFk'
    | 'fechaHoraEntregaIrradiacion'
    | 'usuarioRecibeIrradiacionFk'
    | 'otraIndicacion'
> & {
    indicacionesIrradiacionFks: number[];
};

export type _SolicitudProcesamientoCreateRequest = {
    solicitudProcesamientoEspecializadoId?: number | null;
    solicitudFk: number;
    procedimientoFk: number;
    fechaHoraSolicitud: string | null;
    observaciones: string;
    medicoValidaBancoFk: number | null;
    lavado: _SolicitudProcesamientoLavadoCreateRequest | null;
    reconstituido: _SolicitudProcesamientoReconstituidoCreateRequest | null;
    irradiacion: _SolicitudProcesamientoIrradiacionCreateRequest | null;
};

export type _SolicitudProcesamientoDetalleDeleteRequest = {
    id: number;
    solicitudId: number;
    tipoDetalle: 'LAVADO' | 'RECONSTITUIDO' | 'IRRADIACION';
};

export type _SolicitudProcesamientoValidarRequest = {
    id: number;
    solicitudId: number;
    medicoValidaBancoFk: number;
};

export type _SolicitudProcesamientoRechazarRequest = {
    id: number;
    solicitudId: number;
    observaciones: string;
};

export type _SolicitudProcesamientoIniciarProcesoRequest = {
    id: number;
    solicitudId: number;
};

export type _SolicitudProcesamientoProcesarRequest = {
    id: number;
    solicitudId: number;
    lavadoFragmentacionResultadoFk?: number | null;
    reconstituidoSangreReconstituidaFk?: number | null;
    irradiacionFragmentacionResultadoFk?: number | null;
};

export type _SolicitudProcesamientoCatalogos = {
    procedimientos: _ItemCatalog[];
    indicacionesIrradiacion: _ItemCatalog[];
    fragmentaciones: _SolicitudProcesamientoFragmentacionDisponible[];
    paquetesDisponibles: _SolicitudProcesamientoFragmentacionDisponible[];
    plasmasDisponibles: _SolicitudProcesamientoFragmentacionDisponible[];
};

export type _SolicitudProcesamientoFragmentacionDisponible = {
    fragmentacionFk: number;
    bolsaFk?: number | null;
    clave: string;
    bolsa: string;
    donador: string;
    componenteFk: number;
    componente: string;
    volumen: number;
    fechaExtraccion?: string | null;
    fechaCaducidad: string;
    estatusFragmentacionFk: number;
    estatusFragmentacion: string;
};

export type _SolicitudProcesamientoForm = {
    procedimientoFk: number;
    tipo: _SolicitudProcesamientoTipo;
    fechaHoraSolicitud: string;
    observaciones: string;
    medicoValidaBancoFk: number | null;
    lavadoMotivoSolicitud: string;
    lavadoFragmentacionFk: number;
    numeroLavados: string | number;
    lavadoFinalInvertido: boolean;
    reconstituidoMotivoSolicitud: string;
    horaEntregaFraccionamiento: string;
    grupoSanguineoMadreFk: number | null;
    grupoRhMadreFk: number | null;
    grupoSanguineoHijoFk: number | null;
    grupoRhHijoFk: number | null;
    paqueteFragmentacionFk: number;
    plasmaFragmentacionFk: number;
    irradiacionFragmentacionFk: number;
    componenteFk: number;
    fechaHoraEntregaIrradiacion: string;
    usuarioRecibeIrradiacionFk: number | null;
    indicacionesIrradiacionFks: number[];
    otraIndicacion: string;
    otraIndicacionRequerida: boolean;
};

export type _SolicitudProcesamientoModalProps = {
    componenteOptions: _Option[];
    grupoRhOptions: _Option[];
    grupoSanguineoOptions: _Option[];
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: _SolicitudProcesamientoCreateRequest) => void;
    saving: boolean;
    solicitud: _SolicitudRow | null;
};

export type _SolicitudProcesamientoState = {
    catalogos: _SolicitudProcesamientoCatalogos;
    listBySolicitud: _SolicitudProcesamientoEspecializado[];
    loading: {
        catalogos: boolean;
        list: boolean;
        mutation: boolean;
    };
    lastCreated: boolean;
    lastDeleted: boolean;
};
