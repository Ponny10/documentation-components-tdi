import type {
    _Donador,
    _Ingreso as _IngresoItem,
    _Paciente,
} from 'models/dashboard/ingreso/FormIngreso';

export type _HistoriaClinicaParams = {
    codigoPostal: string | null;
    domicilio: string | null;
    escolaridad: string | null;
    estadoCivil: string | null;
    fecha: Date | null;
    fechaNacimiento: Date | null;
    fullNamePredonador: string | null;
    hora: string | null;
    ingresoId: number;
    ocupacion: string | null;
    readOnly?: boolean;
    readOnlyReason?: string | null;
};

export type _MedicionesHCResponse = {
    exploracionRespuestas: _ExploracionHCRespuesta[];
    medidaRespuestas: _MedidaHCRespuesta[];
    sangreLts: number;
};

type _MedicionesShared = {
    fechaCreo: Date;
    fechaModifico: null;
    ingreso: string;
    ingresoFk: number;
    tipoDato: string;
    tipoDatoFk: number;
    usuarioCreo: string;
    usuarioCreoFk: number;
    usuarioModifico: string;
    usuarioModificoFk: null;
};

export type _ExploracionHCRespuesta = _MedicionesShared & {
    exploracionRespuestaId: number;
    exploracionFk: number;
    exploracion: string;
    respuesta: boolean;
};

export type _MedidaHCRespuesta = _MedicionesShared & {
    medidasRespuestasId: number;
    medidasFk: number;
    medidas: string;
    orden: number;
    respuesta: string | null;
    sexoFk: null;
    sexo: string;
    unidadMedidaSimbolo?: string;
};

//*----ENCUESTAS DINAMICAS-------------------------------------------------------------------------

export type _EncuestaHCResponse = {
    encuestaIngresoId: number;
    encuestaVersionFk: number;
    nombreEncuesta: string;
    usuarioValidoFk: number;
    usuarioValido: string;
    secciones: _Seccion[];
};

export type _Seccion = {
    encuestaSeccionId: number;
    descripcion: string;
    orden: number;
    sexoFk: number | null;
    sexo: string;
    preguntas: _Pregunta[];
};

export type _Pregunta = {
    encuestaPreguntaId: number;
    descripcion: string;
    orden: number;
    sexoFk: number | null;
    sexo: string;
    tipoDatoRespuestaFk: number;
    tipoDatoRespuesta: _TipoDatoRespuesta;
    opcionesDisponibles: _OpcionesDisponible[];
    respuestas: _Respuesta[];
};

export type _TipoDatoRespuesta = 'BOOLEANO' | 'FECHA' | 'NUMERICO' | 'TEXTO';

export type _OpcionesDisponible = {
    encuestaOpcionId: number;
    texto: string;
    valor: number;
    orden: number;
    motivosRechazo: _MotivosRechazo[];
};

export type _MotivosRechazo = {
    motivoRechazoFk: number;
    motivoRechazoDescripcion: string;
};

export type _Respuesta = {
    encuestaRespuestaId: number;
    encuestaOpcionFk?: number | null;
    valor?: null | string | number | Date;
};

//*----INSPECCION FISICA-------------------------------------------------------------------------
export type _MotivoRechazoResponse = {
    ingreso: _RechazoResponse;
    tipoDonador: _ItemCatalog;
    tipoRechazo: number | null;
    motivoRechazo: number | _MotivoRechazoCatalog | null;
    rechazado?: boolean;
};

export type _MotivoRechazoCatalog = _ItemCatalog & {
    tipoRechazoFk?: number | null;
};

export type _RechazoResponse = {
    diasRechazo: number | null;
    complemento: string;
    comentarios: string;
    medicoEvaluoFk?: number | null;
};

//*----HISTORIA CLINICA REQUEST-------------------------------------------------------------------------

export type _HistoriaClinicaRequest = {
    ingresoRespuestas: _IngresoRespuestas;
    encuestaRespuestas: _EncuestaRespuestas;
    ingresoId: number;
    motivoRechazo: _MotivoRechazo;
};

export type _EncuestaRespuestas = {
    respuestaEncuestas: _Respuesta[];
};

export type _IngresoRespuestas = {
    exploracionRespuestas: _ExploracionRespuesta[];
    medidaRespuestas: _MedidaRespuesta[];
};

export type _ExploracionRespuesta = {
    id: number;
    dto: {
        respuesta: boolean;
    };
};

export type _MedidaRespuesta = {
    id: number;
    dto: {
        respuesta: string | null;
    };
};

export type _MotivoRechazo = {
    ingreso: _Ingreso;
    tipoDonador: _TypeId;
    motivoRechazo: _TypeId;
    rechazado?: boolean;
};

export type _Ingreso = {
    diasRechazo: number;
    complemento: string;
    comentarios: string;
    medicoEvaluoFk?: number | null;
};

export type _TypeId = {
    id: number;
};

export type _HistoriaClinicaResponse = {
    motivoRechazoDto: {
        ingreso: _RechazoResponse;
        tipoDonador: _ItemCatalog;
        motivoRechazo: _MotivoRechazoCatalog | null;
        rechazado: boolean;
    };
    encuestaIngresoResultDto: _EncuestaHCResponse & {
        usuarioValidoFk: number;
        usuarioValido: string;
    };
    seccionesRespuestaDto: _MedicionesHCResponse;
    ingresoDetailsDto: {
        ingreso: _IngresoItem;
        donador: _Donador;
        paciente: _Paciente | null;
    };
};

export type _ReporteHistoriaClinicaResponse = { url: string };

export type _PayloadAutorizarHistoriaClinica = { id: number; password: string };

export type _HistoriaClinicaLoadingKey =
    | 'guardar'
    | 'autorizar'
    | 'visualizarReporte'
    | 'imprimirReporte';

export type _HistoriaClinicaLoading = Record<_HistoriaClinicaLoadingKey, boolean>;

export type _HistoriaClinicaState = {
    encuesta: _EncuestaHCResponse;
    mediciones: _MedicionesHCResponse;
    respuestaEncuesta: Record<number, _Respuesta>;
    respuestaEncuestaOriginal: Record<number, _Respuesta>;
    exploracionEditadas: Record<number, _ExploracionHCRespuesta>;
    medidasEditadas: Record<number, _MedidaHCRespuesta>;
    exploracionOriginal: Record<number, _ExploracionHCRespuesta>;
    medidasOriginal: Record<number, _MedidaHCRespuesta>;
    medicoList: _ItemCatalog[];
    motivoRechazo: _MotivoRechazoResponse;
    motivoRechazoList: _ItemCatalog[];
    tipoRechazoList: _ItemCatalog[];
    ingreso: _IngresoItem;
    donador: _Donador;
    paciente: _Paciente | null;
    showImprimirReporte: boolean;
    loading: _HistoriaClinicaLoading;
};
