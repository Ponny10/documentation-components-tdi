import type { UnknownAction } from '@reduxjs/toolkit';
import type {
    _OrderColumns,
    _OrderColumnsRequest,
} from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente } from 'models/administracion/catalogos/paciente';
import type { TipoDato, TipoDatoClave } from 'src/utils/constants';

export type _SimbologiaItem = {
    color: string;
    text: string;
};

export type _OrdenesMultiples = {
    ordenId: number;
    folio: string;
    ingresoClave: string;
    solicitudClave: string;
    pacienteId: number;
    paciente: _Paciente | null;
    bolsaId: number | null;
    bolsaClave: string | null;
    donador?: _Donador | null;
    unidadMedica: _UnidadMedica;
    fechaCreo: string;
    fragmentaciones: {
        bolsaId: number;
        bolsaClave: string;
        fragmentacionId: number;
        fragmentacionClave: string;
        componenteFk: number;
        componenteClave: string;
        componenteDescripcion: string;
    }[];
    estudios: (_Estudio & { checked: boolean })[];
    tipoEstatusOrdenes: {
        tipoEstatusOrdenesId: number;
        descripcion: string;
    };
    tipoOrden: {
        tipoOrdenId: number;
        descripcion: string;
    };
    esExterno: boolean | null;
    enviada: boolean;
    folioSatelite: string;
    folioConcentrador: string;
    checked?: boolean;
};

export type _OrdenesMultiplesResponse = {
    ordenId: number;
    folio: string;
    ingresoClave?: string | null;
    solicitudClave?: string | null;
    pacienteId: number;
    paciente: _PacienteResponse | null;
    bolsaId: number | null;
    bolsaClave: string | null;
    donador?: _DonadorResponse | null;
    fechaCreo: string;
    unidadHospital: _UnidadMedica;
    fragmentaciones: {
        bolsaId: number;
        bolsaClave: string;
        fragmentacionId: number;
        fragmentacionClave: string;
        componenteFk: number;
        componenteClave: string;
        componenteDescripcion: string;
    }[];
    estudios: (_Estudio & { checked: boolean })[];
    tipoEstatusOrdenes: {
        tipoEstatusOrdenesId: number;
        descripcion: string;
    };
    tipoOrden: {
        tipoOrdenId: number;
        descripcion: string;
    };
    esExterno?: boolean | null;
    enviada?: boolean;
    folioSatelite?: string | null;
    folioConcentrador?: string | null;
    checked?: boolean;
};

export type _Estudio = {
    ordenEstudioId: number;
    estudioId: number;
    noVersion: number;
    estudioClave: string;
    descripcion: string;
    analito: (_Analito & { checked: boolean })[];
    checked?: boolean;
};

export type _EstudioResponse = Omit<_Estudio, 'analito'> & {
    analito: _AnalitoResponse[];
};

export type _Analito = {
    analitoId: number;
    analitoClave: string;
    descripcion: string;
    reglaInterpretacionRangoId: number;
    resultadoId: number;
    value: string;
    colorHex: string;
    cantidadDecimal: number;
    isValid: boolean;
    isValidFromUI: boolean; // new property to track validation state from the UI
    valorMinimoReferencia: number | null;
    valorMaximoReferencia: number | null;
    valorMinimoGrisReferencia: number | null;
    valorMaximoGrisReferencia: number | null;
    valorTextoReferencia: string | null;
    tipoMetodoInterpretacionesId: number | null;
    tipoMetodoInterpretaciones: string | null;
    tipoDatoFk: TipoDato;
    tipoDatoClave: TipoDatoClave;
    comentario: string | null;
    usuarioDesvalida: string | null;
    fechaDesvalida: string | null;
    usuarioValida: string | null;
    fechaValido: string | null;
    fechaAsistio: string | null;
    fechaModifico: string | null;
    fechaCreo: string | null;
    fechaTomaMuestra: string | null;
};

export type _AnalitoResponse = Omit<
    _Analito,
    | 'isValidFromUI'
    | 'fechaDesvalida'
    | 'fechaValido'
    | 'fechaAsistio'
    | 'fechaModifico'
    | 'fechaCreo'
    | 'fechaTomaMuestra'
> & {
    checked?: boolean;
    isValidFromUI?: boolean;
    fechaDesvalida: string | null;
    fechaValido: string | null;
    fechaAsistio: string | null;
    fechaModifico: string | null;
    fechaCreo: string | null;
    fechaTomaMuestra: string | null;
};

export type _AnalitoIdentifier = {
    ordenId: number;
    estudioId: number;
    analitoId: number;
};

export type _Sexo = {
    sexoId: number;
    descripcion: string;
};

export type _PacienteResponse = Omit<_Paciente, 'fechaNacimiento'> & {
    fechaNacimiento: string;
};

export type _Donador = {
    donadorId: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    fechaNacimiento: string;
    sexo: _Sexo;
};

export type _DonadorResponse = Omit<_Donador, 'fechaNacimiento'> & {
    fechaNacimiento: string;
};

export type _UnidadMedica = {
    unidadMedicaId: number;
    descripcion: string;
};

export type _RequestOrdenesMultiples = _PageParamsBase & {
    folio: string;
    ingreso?: string;
    unidadMedicaId: number;
    tipoOrdenId: number;
    estudioId: number;
    paciente: string;
    bolsaClave: string;
    bolsaClaveDesde: string;
    bolsaClaveHasta: string;
    fechaCreoInicio: string | null;
    fechaCreoFin: string | null;
    esExterno: boolean;
    enviada: boolean;
};

export type _RequestOrdenesMultiplesByEnvios = _PageParamsBase & {
    envioId: number;
    queryNameEnvioFk: string;
};

export type _ValidateOrdenMultipleRequest = {
    idRes: number;
    valorRes: string;
};

export type _UpdateOrdenesMultiples = {
    Ordenes: {
        ordenId: number;
        OrdenesEstudios: _ConfirmActionItem[];
    };
};

export type _UpdateOrdenesMultiplesEstudioItem = {
    ResultadoId: number;
    estudioClave?: string;
    dto: {
        resultado: string;
        validado: boolean;
        comentario: string | null;
    };
};

export type _UpdateOrdenesMultiplesOrden = {
    OrdenId: number;
    OrdenesEstudios: _UpdateOrdenesMultiplesEstudioItem[];
};

export type _UpdateOrdenesMultiplesRequest = {
    password: string;
    Ordenes: _UpdateOrdenesMultiplesOrden[];
};

export type _DevalidateItem = {
    id: number;
};

export type _ConfirmActionItem = {
    resultadoId: number;
    estudioClave?: string;
    dto?: {
        resultado: string;
        validado: boolean;
        comentario: string | null;
    };
    ordenFk?: number;
};

export type _OrdenEnvioDetallesItem = {
    ordenFk: number;
};

export type _ConfirmActionRequest<T> = {
    password: string;
    data: T[];
};

export type _UmbralCasillaResultadoItem = {
    umbralResultadosId: number;
    descripcion: string;
    colorHex: string;
};

export type _UmbralCasillaResultadoResponse = _UmbralCasillaResultadoItem[];

export type _ValidateOrdenMultipleResponse = {
    colorHex: string;
};

export type _OrdenesMultiplesState<T> = {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    response: _ResponseApiDataWithChecked<T>;
    orderColumns: _OrderColumns[];
    updatedOrdenesMultiples: _ConfirmActionItem[];
    umbralCasillaResultados?: _UmbralCasillaResultadoResponse;
    filters: _RequestOrdenesMultiples;
    selectedAnalito: (_AnalitoIdentifier & { comentario: string }) | null;
    loading: _OrdenesMultiplesLoading;
};

export type _OrdenesMultiplesSliceActions = {
    setFilters: (filters: Partial<_RequestOrdenesMultiples>) => void;
    setCurrentPage: (page: number) => void;
    setPageSize: (size: number) => void;
    getSearchOrdenesMultiples: (filters: _RequestOrdenesMultiples) => void;
    toggleAll: (payload: { checked: boolean }) => UnknownAction;
    toggleOrden: (payload: { ordenId: number }) => UnknownAction;
    toggleEstudio?: (payload: { ordenId: number; estudioId: number }) => UnknownAction;
    toggleAnalito?: (payload: _AnalitoIdentifier) => UnknownAction;
    toggleValidado?: (payload: _AnalitoIdentifier) => UnknownAction;
    toggleAllValidado?: (payload: {
        ordenId: number;
        estudioId: number;
        checked: boolean;
    }) => UnknownAction;
    updateAnalitoValue?: (payload: _AnalitoIdentifier & { value: string }) => UnknownAction;
    setComment?: (payload: _AnalitoIdentifier & { comentario: string }) => UnknownAction;
    setSelectedAnalito?: (
        payload: (_AnalitoIdentifier & { comentario: string }) | null,
    ) => UnknownAction;
    addOrdenesMultiplesToUpdate?: (items: _ConfirmActionItem[]) => void;
    removeOrdenesMultiplesToUpdate: (ids: number[]) => UnknownAction;
    getVerifiedResult?: (payload: {
        resultado: string;
        interpretacionesRangoId: string;
        analitoId: number;
        ordenId: number;
        estudioId: number;
    }) => UnknownAction;
    cancelarOrden?: (payload: { id: number; data: any }) => UnknownAction;
    asistirOrden?: (payload: string) => UnknownAction;
    updateOrdenesMultiples?: (payload: _UpdateOrdenesMultiplesRequest) => UnknownAction;
    devalidateOrdenesMultiples?: (payload: _ConfirmActionRequest<_DevalidateItem>) => UnknownAction;
    setUpdatetOrderColumns?: (payload: _OrderColumnsRequest[]) => UnknownAction;
    updateOrderColumnsVisibility?: (payload: { id: number; visible: boolean }) => UnknownAction;
    validateAll?: () => UnknownAction;
    setLoading?: (payload: { key: _OrdenesMultiplesLoadingKey; value: boolean }) => UnknownAction;
};

export type _TablaOrdenesMultiplesState<TSelection = _ConfirmActionItem> = {
    response: _ResponseApiData<_OrdenesMultiples>;
    updatedOrdenesMultiples: TSelection[];
    selectedAnalito: (_AnalitoIdentifier & { comentario: string }) | null;
    orderColumns: _OrderColumns[];
    umbralCasillaResultados?: _UmbralCasillaResultadoResponse;
    loading: _OrdenesMultiplesLoading;
};

export type _OrdenesMultiplesLoadingKey =
    'guardar' | 'desvalidar' | 'cancelar' | 'asistir' | 'buscar';

export type _OrdenesMultiplesLoading = Record<_OrdenesMultiplesLoadingKey, boolean>;
