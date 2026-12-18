import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _EncuestaHCResponse,
    _ExploracionHCRespuesta,
    _HistoriaClinicaLoadingKey,
    _HistoriaClinicaState,
    _MedicionesHCResponse,
    _MedidaHCRespuesta,
    _MotivoRechazoResponse,
    _PayloadAutorizarHistoriaClinica,
    _Respuesta,
} from 'models/historiaClinica';
import type { _Ingreso, _Donador, _Paciente } from 'models/dashboard/ingreso/FormIngreso';

const initialState: _HistoriaClinicaState = {
    encuesta: {
        encuestaIngresoId: 0,
        encuestaVersionFk: 0,
        nombreEncuesta: '',
        secciones: [],
        usuarioValidoFk: 0,
        usuarioValido: '',
    },
    motivoRechazo: {
        ingreso: {
            diasRechazo: null,
            complemento: '',
            comentarios: '',
            medicoEvaluoFk: null,
        },
        tipoDonador: {
            id: 0,
            descripcion: '',
            fk: undefined,
        },
        tipoRechazo: null,
        motivoRechazo: null,
        rechazado: false,
    },
    mediciones: {
        exploracionRespuestas: [],
        medidaRespuestas: [],
        sangreLts: 0,
    },
    medicoList: [],
    exploracionEditadas: {},
    exploracionOriginal: {},
    medidasEditadas: {},
    medidasOriginal: {},
    respuestaEncuesta: {},
    respuestaEncuestaOriginal: {},
    motivoRechazoList: [],
    tipoRechazoList: [],
    donador: {
        curp: '',
    },
    ingreso: {
        ingresoId: 0,
        clave: '',
        externo: false,
        puestoSangrado: false,
        donadorFk: 0,
        donador: '',
        pacienteFk: 0,
        paciente: '',
        parentescoFk: null,
        parentesco: '',
        tipoUsoTerapeuticoFk: null,
        tipoUsoTerapeutico: '',
        estatusDonadorFk: 0,
        estatusDonador: '',
        motivoRechazoFk: null,
        motivoRechazo: '',
        complemento: null,
        comentarios: null,
        diasRechazo: null,
        turnoFk: null,
        turno: '',
        etiquetasImpresas: false,
        fkUsuarioEnHistoriaClinica: null,
        usuarioEnHistoriaClinica: '',
        fkUsuarioEvaluoHistoriaClinica: null,
        usuarioEvaluoHistoriaClinica: '',
        estatusIngresoFk: 0,
        estatusIngreso: '',
        tipoExtraccionFk: null,
        tipoExtraccion: '',
        tipoDonacionFk: null,
        tipoDonacion: '',
        usuarioCreoFk: 0,
        usuarioCreo: '',
        usuarioModificoFk: 0,
        usuarioModifico: '',
    },
    paciente: null,
    showImprimirReporte: false,
    loading: {
        guardar: false,
        autorizar: false,
        visualizarReporte: false,
        imprimirReporte: false,
    },
};

export const historiaClinicaSlice = createSlice({
    initialState,
    name: 'historiaClinica',
    reducers: {
        getMedicionesHC: (_state, _action: PayloadAction<number>) => {},
        setMedicionesHCIniciales: (
            state: _HistoriaClinicaState,
            action: PayloadAction<Record<number, _MedidaHCRespuesta>>,
        ) => {
            state.medidasOriginal = action.payload;
            state.medidasEditadas = action.payload;
        },
        setMedidaRespuesta: (state, action: PayloadAction<_MedidaHCRespuesta>) => {
            state.medidasEditadas[action.payload.medidasRespuestasId] = action.payload;
        },
        setExploracionesHCIniciales: (
            state: _HistoriaClinicaState,
            action: PayloadAction<Record<number, _ExploracionHCRespuesta>>,
        ) => {
            state.exploracionOriginal = action.payload;
            state.exploracionEditadas = action.payload;
        },
        setExploracionRespuesta: (state, action: PayloadAction<_ExploracionHCRespuesta>) => {
            state.exploracionEditadas[action.payload.exploracionRespuestaId] = action.payload;
        },
        setMedicionesHC: (
            state: _HistoriaClinicaState,
            action: PayloadAction<_MedicionesHCResponse>,
        ) => {
            state.mediciones = action.payload;
        },
        getHistoriaClinica: (_state, _action: PayloadAction<number>) => {},
        getEncuesta: (_state, _action: PayloadAction<number>) => {},
        setEncuesta: (state: _HistoriaClinicaState, action: PayloadAction<_EncuestaHCResponse>) => {
            state.encuesta = action.payload;
        },
        setRespuestaIniciales: (state, action: PayloadAction<Record<number, _Respuesta>>) => {
            state.respuestaEncuesta = { ...action.payload };
            state.respuestaEncuestaOriginal = { ...action.payload };
        },
        setRespuesta: (state, action: PayloadAction<_Respuesta>) => {
            state.respuestaEncuesta[action.payload.encuestaRespuestaId] = action.payload;
        },
        getTipoRechazo: () => {},
        setTipoRechazo: (state: _HistoriaClinicaState, action: PayloadAction<_ItemCatalog[]>) => {
            state.tipoRechazoList = action.payload;
        },
        getMotivosRechazoPorTipo: (_state, _action: PayloadAction<number>) => {},
        setMotivosRechazo: (
            state: _HistoriaClinicaState,
            action: PayloadAction<_ItemCatalog[]>,
        ) => {
            state.motivoRechazoList = action.payload;
        },
        getMotivoRechazo: (_state, _action: PayloadAction<number>) => {},
        setMotivoRechazo: (
            state: _HistoriaClinicaState,
            action: PayloadAction<_MotivoRechazoResponse>,
        ) => {
            state.motivoRechazo = action.payload;
        },
        setTipoDonador: (state: _HistoriaClinicaState, action: PayloadAction<number>) => {
            state.motivoRechazo.tipoDonador.id = action.payload;
        },
        setDonador: (state: _HistoriaClinicaState, action: PayloadAction<_Donador>) => {
            state.donador = action.payload;
        },

        setPaciente: (state: _HistoriaClinicaState, action: PayloadAction<_Paciente | null>) => {
            state.paciente = action.payload;
        },

        setIngreso: (state: _HistoriaClinicaState, action: PayloadAction<_Ingreso>) => {
            state.ingreso = action.payload;
        },
        guardarHistoriaClinica: (_state, _action: PayloadAction<number>) => {},
        resetMotivoRechazo: (state: _HistoriaClinicaState) => {
            state.motivoRechazo.tipoRechazo = null;
            state.motivoRechazo.motivoRechazo = null;
            state.motivoRechazo.ingreso.diasRechazo = null;
            state.motivoRechazo.rechazado = false;
            state.motivoRechazoList = [];
        },
        resetHistoriaClinica: () => initialState,
        autorizarHistoriaClinica: (
            _state,
            _action: PayloadAction<_PayloadAutorizarHistoriaClinica>,
        ) => {},
        visualizarReporte: (_state, _action: PayloadAction<number>) => {},
        imprimirReporte: (_state, _action: PayloadAction<number>) => {},
        setShowImprimirReporte: (state, action: PayloadAction<boolean>) => {
            state.showImprimirReporte = action.payload;
        },
        setLoading: (
            state,
            action: PayloadAction<{ key: _HistoriaClinicaLoadingKey; value: boolean }>,
        ) => {
            state.loading[action.payload.key] = action.payload.value;
        },
    },
});

export const historiaClinicaActions = historiaClinicaSlice.actions;
