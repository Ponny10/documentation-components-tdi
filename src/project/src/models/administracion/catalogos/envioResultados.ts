import type {
    _AnalitoIdentifier,
    _OrdenesMultiples,
    _RequestOrdenesMultiples,
    _TablaOrdenesMultiplesState,
} from 'models/laboratorio/ordenesMultiples';
import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumnsResponse,
} from './baseCatalog';
import type { _WarningContainer } from 'models/general';

export type _EnvioResultados = _BaseCatalog & {
    envioResultadosId: number;
    reglaInterpretacionFk: number;
    reglaInterpretacion: string;
    ordenEstudioFk: number;
    ordenEstudio: string;
    resultado: string;
    validado: boolean;
    rechazado: boolean;
    analitoFk: number;
    analito: string;
    equipoLISFk: number;
    equipoLIS: string;
    usuarioValidoFk: number;
    usuarioValido: string;
    comentario?: string;
    fechaValido?: string;
    usuarioDesvalidaFk?: number;
    usuarioDesvalida?: string;
    fechaDesvalida?: string;
    usuarioAsistioFk?: number;
    usuarioAsistio?: string;
    fechaAsistio?: string;
    usuarioTomaMuestraFk?: number;
    usuarioTomaMuestra?: string;
    fechaTomaMuestra?: string;
};

export type _EnvioResultadosResponse = _BaseCatalogResponse & {
    resultadoId: number;
    reglaInterpretacionFk: number;
    reglaInterpretacion: string;
    ordenEstudioFk: number;
    ordenEstudio: string;
    resultado: string;
    validado: boolean;
    rechazado: boolean;
    analitoFk: number;
    analito: string;
    equipoLISFk: number;
    equipoLIS: string;
    usuarioValidoFk: number;
    usuarioValido: string;
    comentario?: string;
    fechaValido?: string;
    usuarioDesvalidaFk?: number;
    usuarioDesvalida?: string;
    fechaDesvalida?: string;
    usuarioAsistioFk?: number;
    usuarioAsistio?: string;
    fechaAsistio?: string;
    usuarioTomaMuestraFk?: number;
    usuarioTomaMuestra?: string;
    fechaTomaMuestra?: string;
};

export type _EnvioResultadosRequest = {
    reglaInterpretacionesFk: number;
    ordenEstudioFk: number;
    resultado: string;
    validado: boolean;
    rechazado: boolean;
    analitoFk: number;
    equipoLISFk: number;
    usuarioValidoFk: number;
    comentarios?: string;
    fechaValido?: string;
    usuarioDesvalidaFk?: number | null;
    fechaDesvalida?: string;
    usuarioAsistioFk?: number | null;
    fechaAsistio?: string;
    usuarioTomaMuestraFk?: number | null;
};

export type _RequestOrdenesMultiplesResultadosEnvios = _PageParamsBase & {
    folio: string;
    unidadMedicaId: number;
    tipoOrdenId: number;
    estudioId: number;
    paciente: string;
    bolsaClave: string;
    bolsaClaveDesde: string;
    bolsaClaveHasta: string;
    fechaCreoInicio: string | null;
    fechaCreoFin: string | null;
    ingreso?: string;
};

export type _EnvioResultadosUpdateOrdenResponse = {
    actualizacionesPorUnidad: ActualizacionPorUnidad[];
    warning: _WarningContainer;
};

export type ActualizacionPorUnidad = {
    resultados: {
        data: DataItem[];
        warning: _WarningContainer;
    }[];
    unidadMedicaFk: number;
};

export type DataItem = {
    analitoClave: string | null;
    analitoId: number;
    comentario: string | null;
    estudioClave: string | null;
    fechaDesvalida: string | null;
    fechaValido: string | null;
    folioConcentrador: string | null;
    ordenEstudioId: number;
    ordenId: number;
    rechazado: boolean;
    resultadoId: number;
    unidadMedicaFk: number;
    usuarioDesvalidaFk: number | null;
    usuarioValidoFk: number | null;
    validado: boolean;
    valorAnterior: string | null;
    valorNuevo: string | null;
};

export type _EnvioResultadosSelection = { id: number };

export type _EnvioResultadosState = _TablaOrdenesMultiplesState<_EnvioResultadosSelection> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    envioResultadosCombo: _CatalogEntry | null;
    responseDetalles: _ResponseApiData<_OrdenesMultiples>;
    responseEnvios: _ResponseApiData<_EnvioResultados>;
    orderColumnsOrdenes: _OrderColumnsResponse[];
    filters: _RequestOrdenesMultiplesResultadosEnvios;
};

export type _ModalEnvioResultados = _ModalCatalog<_EnvioResultados> & {
    isSendModal?: boolean;
    onSend?: () => void;
};

export type _FormEnvioResultadosProps = _FormCatalogProps<_EnvioResultados>;

export type _GetEnvioResultadosColumnsProps = _GetCatalogColumnsProps<_EnvioResultados>;
