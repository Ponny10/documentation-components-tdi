import type {
    _BaseCatalogResponse,
    _OrderColumns,
} from 'models/administracion/catalogos/baseCatalog';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { _ImpresionResponse } from 'models/general/reports';
import type { _CompatibilidadesLocalUI } from 'models/bancoDeSangre/compatibilidades';

export type _SolicitudRow = {
    solicitudId: number;
    folio?: string | null;
    paciente?: string | null;
    pacienteId?: number;
    componentesSolicitados: number;
    componentesDetalle?: string | null;
    estatus?: string | null;
    gpoSang?: string | null;
    grupoSanguineo?: string | null;
    grupoSanguineoFk?: GrupoSanguineo | null;
    grupoRh?: string | null;
    grupoRhFk?: GrupoRH | null;
    servicio?: string | null;
    medico?: string | null;
    diagnostico?: string | null;
    comentarios?: string | null;
    motivoCancelacion?: string | null;
    fechaHoraSolicitud?: string | null;
    numCama?: string | null;
    volumenSolicitadoMl?: number | null;
    aplicacionInmediataOQuirofanoMl?: number | null;
    enReservaMl?: number | null;
    seIgnoraGrupoSanguineo?: boolean | null;
    hto?: number | null;
    hb?: number | null;
    plaq?: number | null;
    externo?: boolean | null;
    hospitalizado?: boolean | null;
    transfusionesPrevias?: boolean | null;
    fechaUltimaTransfusion?: string | null;
    reaccionesTransfusionales?: boolean | null;
    detalleReaccionTransfusional?: string | null;
    embarazosPrevios?: boolean | null;
    numeroGestaciones?: number | null;
    neonatoEnfermedadHemolitica?: boolean | null;
    indicacionTransfusion?: string | null;
    fechaHoraTransfusion?: string | null;
};

export type _SolicitudImpresionResponse = _ImpresionResponse;

export type _SolicitudVisualizacionResponse = { url: string };

export type _SolicitudImpresionTipo =
    'etiquetas' | 'reporte' | 'visualizacion' | 'compatibilidad' | 'cruzada';

export type _SolicitudImpresionLoading = {
    tipo: _SolicitudImpresionTipo;
    id: number;
    value: boolean;
};

export type _SolicitudCompatibilidadFila = _CompatibilidadesLocalUI & {
    compatibilidadId?: number;
};

export type _SolicitudCompatibilidadesColumnProps = {
    orderColumns: _OrderColumns[];
    compatibilidadesBD: _SolicitudCompatibilidadFila[];
    imprimirCompatibilidad: (id: number) => void;
    imprimirCruzada: (id: number) => void;
    impresionesEnProceso: Record<_SolicitudImpresionTipo, number[]>;
};

export type _SolicitudTransfusionUnit = {
    compatibilidadId?: number | null;
    fragmentacionId: number;
    alicuotaId?: number | null;
    bolsaId?: number | null;
    componenteId?: number | null;
    transfusionId?: number | null;
    eventoAdversoFk?: number | null;
    unidadKey?: string | null;
    tipoUnidad?: string | null;
    salida?: string | null;
    unidad?: string | null;
    claveFragmentacion?: string | null;
    fragmentacion?: string | null;
    donador?: string | null;
    abo?: string | null;
    compatibilidad?: string | null;
    transportista?: string | null;
    fechaCaducidad?: string | null;
};

export type _SolicitudCompatibilidad = {
    bolsaClave: string;
    compatible: boolean;
    componente: string;
    componenteFk: number;
    donadorNombre: string;
    fechaCaducidad: string;
    fechaExtraccion: string;
    fragmentacionId: number;
    grupoRhDisponente: string;
    grupoRhDisponenteFk: number;
    ordenClave: string;
    ordenFk: number;
    solicitudFk: number;
    transfundida: boolean;
    volumen: number;
};

export type _SolicitudOrdenLaboratorio = {
    ordenId: number;
    folio?: string | null;
    estudios?: string | null;
    estatus?: string | null;
    fechaCreo: string;
};

export type _SolicitudSearchRequest = {
    page: number;
    pageSize: number;
    paciente: string;
    fechaInicio?: string;
    fechaFin?: string;
};

export type _SolicitudPaciente = {
    pacienteId: number;
    clave?: string | null;
    nombre?: string | null;
    apPaterno?: string | null;
    apMaterno?: string | null;
    nss?: string | null;
};

export type _SolicitudPacienteSearchRequest = {
    page: number;
    pageSize: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
};

export type _SearchBolsa = {
    bolsaClave: string;
    componente: string;
    solicitudId: number;
};

export type _SearchBolsaResponse = {
    fragmentacionFk: number;
    componente: string;
    componenteFk: number;
    donador: string;
    fechaCaducidad: string;
};

export type _SolicitudTransfusion = {
    transfusionId: number | null;
    transfusionDetalleId: number | null;
    solicitudFk: number;
    fragmentacionFk: number | null;
    componenteFk: number | null;
    componente: string;
    bolsaClave: string;
    claveDonador: string;
    donador: string;
    fechaCaducidad: string;
    temperatura: number | null;
    fechaTransfusion: string;
    eventoAdversoFk: number | null;
    eventoAdverso: string | null;
    estadoTransfusionFk: number | null;
    estadoTransfusion: string;
};

export type _SolicitudTransfusionLocal = {
    localId: string;
    fragmentacionFk: number | null;
    componenteFk: number | null;
    componente: string;
    bolsaClave: string;
    donador: string;
    fechaCaducidad: string;
    temperatura: number | null;
};

export type _TransfusionesRequest = {
    solicitudFk?: number;
    fechaTransfusion?: string;
    transportista: string;
    responsableFk?: number;
    detalles: {
        transfusionFk?: number;
        fragmentacionFk: number;
        temperatura: number;
        estadoTransfusionFk?: number;
        eventoAdversoFk?: number;
    }[];
};

export type _TransfusionesResponse = _BaseCatalogResponse & {
    solicitudFk: number;
    solicitud: string;
    fechaTransfusion: string;
    transportista: string;
    responsableFk: number;
    responsable: string;
    detalles: _BaseCatalogResponse &
        {
            transfusionDetalleId: number;
            transfusionFk: number;
            transfusion: string;
            fragmentacionFk: number;
            fragmentacion: string;
            bolsaFk: number;
            bolsa: string;
            componenteFk: number;
            componente: string;
            temperatura: number;
            estadoTransfusionFk: number;
            estadoTransfusion: string;
            eventoAdversoFk: number;
            eventoAdverso: string;
        }[];
};

export type _TransfusionesSearchTransfusionesRequest = {
    page: number;
    pageSize: number;
    busqueda: string;
    externalUnidadMedicaId: number;
    solicitudFk: number;
};

export type _SolicitudComponenteForm = {
    componenteFk: number;
    cantidad: string | number;
};

export type _SolicitudCreateForm = {
    diagnosticoFk: number;
    diagnosticoDetalle: string;
    medicoFk: number;
    medicoDetalle: string;
    servicioFk: number;
    comentarios: string;
    pacienteFk: number;
    paciente: string;
    estatus?: number;
    fechaHoraSolicitud: string;
    numCama: string | null;
    brazalete: string;
    prioridadSolicitudFk: number;
    volumenSolicitadoMl: string | number | null;
    aplicacionInmediataOquirofanoMl: string | number | null;
    enReservaMl: string | number | null;
    seIgnoraGrupoSanguineo: boolean;
    hto: string | number | null;
    hb: string | number | null;
    plaq: string | number | null;
    externo: boolean;
    hospitalizado: boolean;
    transfusionesPrevias: boolean;
    fechaUltimaTransfusion: string | null;
    reaccionesTransfusionales: boolean;
    detalleReaccionTransfusional: string;
    embarazosPrevios: boolean;
    numeroGestaciones: string | number | null;
    neonatoEnfermedadHemolitica: boolean;
    indicacionTransfusion: string;
    fechaHoraTransfusion: string | null;
    componentes: _SolicitudComponenteForm[];
};

export type _SolicitudCreateRequest = Omit<
    _SolicitudCreateForm,
    'componentes' | 'fechaHoraSolicitud' | 'numCama' | 'paciente'
> & {
    check: boolean;
    numCama: string | null;
    fechaHoraSolicitud: string | null;
    volumenSolicitadoMl: number | null;
    aplicacionInmediataOquirofanoMl?: number;
    enReservaMl: number | null;
    hto: number | null;
    hb: number | null;
    plaq: number | null;
    fechaUltimaTransfusion: string | null;
    numeroGestaciones: number | null;
    fechaHoraTransfusion: string | null;
    componentes: Array<{ componenteFk: number; cantidad: number }>;
};

export type _SolicitudCancelRequest = {
    solicitudId: number;
    motivoCancelacion: string;
};

export type _SolicitudTransfusionRequest = {
    solicitudId: number;
    permitirIncompatibilidad: boolean;
    unidades: Array<{
        compatibilidadId?: number | null;
        fragmentacionId: number;
        alicuotaId?: number | null;
        unidadKey: string;
        transportista: string | null;
    }>;
};

export type _SolicitudGuardarFragmentacionRequest = {
    solicitudFk: number;
    transportista: string;
    transfusiones: Array<{
        fragmentacionFk: number;
        temperatura: number;
    }>;
};

export type _SolicitudEventosAdversosRequest = {
    solicitudId: number;
    unidades: Array<{ transfusionId: number; eventoAdversoFk: number }>;
};

export type _SolicitudCatalogos = {
    prioridades: _ItemCatalog[];
    estados: _ItemCatalog[];
    eventosAdversos: _ItemCatalog[];
};

export type _SolicitudMutation =
    'crear' | 'cancelar' | 'transfundir' | 'eventosAdversos' | 'guardarFragmentacion' | null;

export type _SolicitudCompatibilidadesValidarFragmentacionRequest = {
    bolsaClave: string;
    componenteFk: number;
    solicitudFk: number;
};

export type _SolicitudCompatibilidadesValidarFragmentacionResponse = {
    donador: {
        nombre: string;
        clave: string;
        id: number;
    };
    bolsa: {
        fechaCaducidad: string;
        fechaExtraccion: string;
        fragmentacionFk: number;
        grupoRhFk: GrupoRH;
        grupoSanguineoFk: GrupoSanguineo;
        esCompatible: boolean;
    };
};

export type _SolicitudCompatibilidadesSearchCompatibilidadesRequest = {
    page: number;
    pageSize: number;
    busqueda: string;
    externalUnidadMedicaId?: number;
    solicitudFk: number;
};

export type _SolicitudCompatibilidadesFragmentacionGridRequest = {
    bolsaClave: string;
    componenteFk: number;
};

export type _SolicitudCompatibilidadesFragmentacionGridResponse = {
    compatibilidadId: number;
    fragmentacionId: number;
    donadorNombre: string;
    solicitudFk: number;
    grupoSanguineoDisponenteFk: number;
    grupoRhDisponenteFk: number;
    grupoSanguineoDisponente: string;
    grupoRhDisponente: string;
    bolsaClave: string;
    componenteFk: number;
    componente: string;
    volumen: number;
    fechaExtraccion: string;
    fechaCaducidad: string;
    ordenFk: number;
    ordenClave: string;
    compatible: boolean;
    transfundida: boolean;
};

export type _SolicitudCompatibilidadesCreateBatchConOrdenRequest = {
    compatibilidades: {
        bolsaClave: string;
        componenteFk: number;
        solicitudFk: number;
    }[];
};

export type _SolicitudCompatibilidadesCreateBatchConOrdenResponse = _BaseCatalogResponse & {
    compatibilidadId: number;
    solicitudFk: number;
    solicitud: string;
    ordenFk: number;
    orden: string;
    fragmentacionFk: number;
    fragmentacion: string;
    transfundida: boolean;
};

export type CompatibilidadFormValues = {
    nombrePaciente: string;
    edadPaciente: string;
    folioBolsa: string;
    componenteFk: number | undefined;
    donador: string;
    fechaExtraccion: string;
    fechaCaducidad: string;
};

export type _SolicitudState = {
    impresionesEnProceso: Record<_SolicitudImpresionTipo, number[]>;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    catalogos: _SolicitudCatalogos;
    diagnosticos: _ItemCatalog[];
    orderColumns: _OrderColumns[];
    response: _ResponseApiData<_SolicitudRow>;
    pacientes: _ResponseApiData<_SolicitudPaciente>;
    query: _SolicitudSearchRequest;
    searchBolsa: _SearchBolsaResponse | null;
    transfusiones: _SolicitudTransfusion[];
    transfusionesLocales: _SolicitudTransfusionLocal[];
    transfusionUnits: _SolicitudTransfusionUnit[];
    loading: _SolicitudLoading;
    lastMutation: _SolicitudMutation;
};

export type _SolicitudLoadingKey =
    | 'search'
    | 'pacientes'
    | 'searchBolsa'
    | 'transfusiones'
    | 'transfusionUnits'
    | 'diagnosticos'
    | 'ordenes'
    | 'crear'
    | 'cancelar'
    | 'transfundir'
    | 'eventosAdversos'
    | 'guardarTransfusion';

export type _SolicitudLoading = Record<_SolicitudLoadingKey, boolean>;
