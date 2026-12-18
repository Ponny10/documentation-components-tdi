import { combineReducers } from '@reduxjs/toolkit';
import { localPersistReducer as persistReducer, storage } from 'store/localPersistence';

import { almacenActions, almacenSlice } from './almacen';
import { analitoActions, analitoSlice } from './analito';
import { anticoagulanteActions, anticoagulanteSlice } from './anticoagulante';
import { articulosInsumoActions, articulosInsumoSlice } from './articulosInsumo';
import { cajonesActions, cajonesSlice } from './cajones';
import { claveIntegradorActions, claveIntegradorSlice } from './claveIntegrador';
import { conexionUnidadMedicaActions, conexionUnidadMedicaSlice } from './conexionUnidadMedica';
import { componenteActions, componenteSlice } from './componente';
import { conectorActions, conectorSlice } from './conector';
import { configuracionActions, configuracionSlice } from './configuracion';
import { controlAnalisisActions, controlAnalisisSlice } from './controlAnalisis';
import { controlActions, controlSlice } from './control';
import { controlCodigoActions, controlCodigoSlice } from './controlCodigo';
import { controlMascaraActions, controlmascaraSlice } from './controlMascara';
import { convenioActions, convenioSlice } from './convenio';
import { donadorActions, donadorSlice } from './donador';
import { dedoActions, dedoSlice } from './dedo';
import { delegacionActions, delegacionSlice } from './delegacion';
import { devolucionesActions, devolucionesSlice } from './devoluciones';
import { diagnosticoActions, diagnosticoSlice } from './diagnostico';
import { documentosActions, documentosSlice } from './documentos';
import { encuestaActions, encuestaSlice } from './encuesta';
import { encuestaSeccionActions, encuestaSeccionSlice } from './encuestaSeccion';
import { empresaActions, empresaSlice } from './empresa';
import { envioOrdenesActions, envioOrdenesSlice } from './envioOrdenes';
import { envioResultadosActions, envioResultadosSlice } from './envioResultados';
import { equipoActions, equipoSlice } from './equipo';
import { equipoLISAnalitoActions, equipoLISAnalitoSlice } from './equipoLISAnalito';
import { fallaEquipoLISActions, fallaEquipoLISSlice } from './fallaEquipoLIS';
import { escolaridadActions, escolaridadSlice } from './escolaridades';
import { especialidadActions, especialidadSlice } from './especialidades';
import { estadoActions, estadoSlice } from './estado';
import { estadosCivilActions, estadosCivilSlice } from './estadosCivil';
import { estudioActions, estudioSlice } from './estudio';
import { exploracionActions, exploracionSlice } from './exploracion';
import {
    grupoResultadoReferenciasActions,
    grupoResultadoReferenciasSlice,
} from './grupoResultadoReferencias';
import { grupoRHActions, grupoRHSlice } from './grupoRH';
import { grupoSanguineoActions, grupoSanguineoSlice } from './grupoSanguineo';
import { indicacionActions, indicacionSlice } from './indicacion';
import { irradiacionesActions, irradiacionesSlice } from './irradiaciones';
import { interpretacionesTablaActions, interpretacionesTablaSlice } from './interpretacionesTabla';
import { interpretacionesRangoActions, interpretacionesRangoSlice } from './interpretacionesRango';
import { interpretacionesTextoActions, interpretacionesTextoSlice } from './interpretacionesTexto';
import { localidadActions, localidadSlice } from './localidad';
import { lugarAtencionActions, lugarAtencionSlice } from './lugarAtencion';
import { mascaraActions, mascaraSlice } from './mascara';
import { medicoActions, medicoSlice } from './medico';
import { medidaActions, medidaSlice } from './medida';
import { motivoRechazoActions, motivoRechazoSlice } from './motivoRechazo';
import { motivoSalidaActions, motivoSalidaSlice } from './motivoSalida';
import { municipioActions, municipioSlice } from './municipio';
import { ocupacionActions, ocupacionSlice } from './ocupaciones';
import { pacienteActions, pacienteSlice } from './paciente';
import { paisActions, paisSlice } from './pais';
import { parentescoActions, parentescoSlice } from './parentesco';
import { posicionesActions, posicionesSlice } from './posiciones';
import { procedenciaActions, procedenciaSlice } from './procedencia';
import { puestoActions, puestoSlice } from './puesto';
import { racksActions, racksSlice } from './racks';
import { recepcionActions, recepcionSlice } from './recepcion';
import {
    reglasInterpretacionesActions,
    reglasInterpretacionesSlice,
} from './reglasInterpretaciones';
import { religionActions, religionesSlice } from './religiones';
import { resultadoCalidadActions, resultadoCalidadSlice } from './resultadoCalidad';
import { seccionActions, seccionSlice } from './seccion';
import { sexoActions, sexoSlice } from './sexo';
import { tipoDatoActions, tipoDatoSlice } from './tipoDato';
import { tipoDatoRespuestaActions, tipoDatoRespuestaSlice } from './tipoDatoRespuesta';
import { tipoDerechoHabienteActions, tipoDerechoHabienteSlice } from './tipoDerechoHabiente';
import { tipoDonacionActions, tipoDonacionSlice } from './tipoDonaciones';
import { tipoDonadorActions, tipoDonadorSlice } from './tipoDonador';
import { tipoEdadMedidaActions, tipoEdadMedidaSlice } from './tipoEdadMedida';
import { tipoEnvioActions, tipoEnvioSlice } from './tipoEnvio';
import { tipoExploracionSlice, tipoExploracionActions } from './tipoExploracion';
import { tipoExtraccionActions, tipoExtraccionSlice } from './tipoExtraccion';
import { tipoFragmentacionActions, tipoFragmentacionSlice } from './tipoFragmentacion';
import {
    tipoMetodoInterpretacionActions,
    tipoMetodoInterpretacionSlice,
} from './tipoMetodoInterpretaciones';
import { tipoMovimientoActions, tipoMovimientoSlice } from './tipoMovimiento';
import { tipoOrdenActions, tipoOrdenSlice } from './tipoOrden';
import { tipoOrigenActions, tipoOrigenSlice } from './tipoOrigen';
import { tipoProcesamientoActions, tipoProcesamientoSlice } from './tipoProcesamiento';
import { tipoRechazoActions, tipoRechazoSlice } from './tipoRechazo';
import { tipoTransporteActions, tipoTransporteSlice } from './tipotransporte';
import { tipoUnidadMedicaActions, tipoUnidadMedicaSlice } from './tipoUnidadMedica';
import { tipoUsoTerapeuticoActions, tipousoterapeuticoSlice } from './tipousoterapeutico';
import { tanquesActions, tanquesSlice } from './tanques';
import { turnoActions, turnoSlice } from './turno';
import { unidadMedicaActions, unidadMedicaSlice } from './unidadMedica';
import { unidadMedidaActions, unidadMedidaSlice } from './unidadMedida';
import { usuarioInternoActions, usuarioInternoSlice } from './usuarioInterno';
import {
    vacacionesUsuarioInternoActions,
    vacacionesUsuarioInternoSlice,
} from './vacacionesUsuarioInterno';

export const catalogosActions = {
    almacenActions,
    analitoActions,
    anticoagulanteActions,
    articulosInsumoActions,
    cajonesActions,
    claveIntegradorActions,
    componenteActions,
    conectorActions,
    configuracionActions,
    controlAnalisisActions,
    controlActions,
    controlCodigoActions,
    conexionUnidadMedicaActions,
    controlMascaraActions,
    convenioActions,
    donadorActions,
    dedoActions,
    delegacionActions,
    devolucionesActions,
    diagnosticoActions,
    documentosActions,
    encuestaActions,
    encuestaSeccionActions,
    empresaActions,
    envioOrdenesActions,
    envioResultadosActions,
    equipoActions,
    equipoLISAnalitoActions,
    fallaEquipoLISActions,
    escolaridadActions,
    especialidadActions,
    estadoActions,
    estadosCivilActions,
    estudioActions,
    exploracionActions,
    grupoResultadoReferenciasActions,
    grupoRHActions,
    grupoSanguineoActions,
    indicacionActions,
    irradiacionesActions,
    interpretacionesRangoActions,
    interpretacionesTablaActions,
    interpretacionesTextoActions,
    localidadActions,
    lugarAtencionActions,
    mascaraActions,
    medicoActions,
    medidaActions,
    motivoRechazoActions,
    motivoSalidaActions,
    municipioActions,
    ocupacionActions,
    pacienteActions,
    paisActions,
    parentescoActions,
    posicionesActions,
    procedenciaActions,
    puestoActions,
    racksActions,
    recepcionActions,
    reglasInterpretacionesActions,
    religionActions,
    resultadoCalidadActions,
    seccionActions,
    sexoActions,
    tipoDatoActions,
    tipoDatoRespuestaActions,
    tipoDerechoHabienteActions,
    tipoDonacionActions,
    tipoDonadorActions,
    tipoEdadMedidaActions,
    tipoEnvioActions,
    tipoExploracionActions,
    tipoExtraccionActions,
    tipoFragmentacionActions,
    tipoMetodoInterpretacionActions,
    tipoMovimientoActions,
    tipoOrdenActions,
    tipoOrigenActions,
    tipoProcesamientoActions,
    tipoRechazoActions,
    tipoTransporteActions,
    tipoUnidadMedicaActions,
    tipoUsoTerapeuticoActions,
    tanquesActions,
    turnoActions,
    unidadMedicaActions,
    unidadMedidaActions,
    usuarioInternoActions,
    vacacionesUsuarioInternoActions,
};

const persistenciaAnticoagulante = {
    key: 'catalogo_anticoagulante',
    storage,
    whitelist: ['anticoagulanteCombo'] as const,
};

const persistenciaPais = {
    key: 'catalogo_pais',
    storage,
    whitelist: ['paisCombo'] as const,
};

const persistenciaEquipoLIS = {
    key: 'catalogo_equipoLIS',
    storage,
    whitelist: ['equipoLISCombo'] as const,
};
const persistenciaAnalito = {
    key: 'catalogo_analito',
    storage,
    whitelist: ['analitoCombo'] as const,
};
const persistenciaEstado = {
    key: 'catalogo_estado',
    storage,
    whitelist: ['estadoCombo'] as const,
};

const persistenciaMunicipio = {
    key: 'catalogo_municipio',
    storage,
    whitelist: ['municipioCombo'] as const,
};

const persistenciaTanque = {
    key: 'catalogo_tanque',
    storage,
    whitelist: ['tanqueCombo'] as const,
};

const persistenciaCajon = {
    key: 'catalogo_cajon',
    storage,
    whitelist: ['cajonCombo'] as const,
};

const persistenciaUnidadMedida = {
    key: 'catalogo_unidad_medida',
    storage,
    whitelist: ['unidadMedidas'] as const,
};

const persistenciaUnidadMedica = {
    key: 'catalogo_unidad_medica',
    storage,
    whitelist: ['unidadMedicaCombo'] as const,
};

const persistenciaUsuarioInterno = {
    key: 'catalogo_usuario_interno',
    storage,
    whitelist: ['usuarioInternoCombo'] as const,
};

const persistenciaClaveIntegrador = {
    key: 'catalogo_clave_integrador',
    storage,
    whitelist: ['claveIntegradorCombo'] as const,
};

const persistenciaComponente = {
    key: 'catalogo_componente',
    storage,
    whitelist: ['componentes'] as const,
};

const persistenciaSeccion = {
    key: 'catalogo_seccion',
    storage,
    whitelist: ['seccionesCombo'] as const,
};

const persistenciaIndicacion = {
    key: 'catalogo_indicacion',
    storage,
    whitelist: ['indicacionesCombo'] as const,
};

const persistenciaEspecialidad = {
    key: 'catalogo_especialidad',
    storage,
    whitelist: ['especialidadesCombo'] as const,
};

const persistenciaPuesto = {
    key: 'catalogo_puesto',
    storage,
    whitelist: ['puestoCombo'] as const,
};

const persistenciaPaciente = {
    key: 'catalogo_paciente',
    storage,
    whitelist: ['pacienteCombo'] as const,
};

const persistenciaSexo = {
    key: 'catalogo_sexo',
    storage,
    whitelist: ['sexoCombo'] as const,
};

const persistenciaEstudio = {
    key: 'catalogo_estudio',
    storage,
    whitelist: ['estudiosCombo'] as const,
};

const persistenciaTipoDato = {
    key: 'catalogo_tipoDato',
    storage,
    whitelist: ['tipoDatoCombo'] as const,
};

const persistenciaTipoDatoRespuesta = {
    key: 'catalogo_tipoDatoRespuesta',
    storage,
    whitelist: ['tipoDatoRespuestaCombo'] as const,
};

const persistenciaTipoRechazo = {
    key: 'catalogo_tipoRechazo',
    storage,
    whitelist: ['tipoRechazoCombo'] as const,
};

const persistenciaTipoProcesamiento = {
    key: 'catalogo_tipoProcesamiento',
    storage,
    whitelist: ['tipoProcesamientoCombo'] as const,
};

const persistenciaMotivoRechazo = {
    key: 'catalogo_motivoRechazo',
    storage,
    whitelist: ['motivosRechazoCombo'] as const,
};

const persistenciaDelegacion = {
    key: 'catalogo_delegacion',
    storage,
    whitelist: ['delegacionCombo'] as const,
};

const persistenciaTipoUnidadMedica = {
    key: 'catalogo_tipoUnidadMedica',
    storage,
    whitelist: ['tipoUnidadMedicaCombo'] as const,
};

const persistenciaTipoMovimientos = {
    key: 'catalogo_tipoMovimiento',
    storage,
    whitelist: ['tiposMovimientosCombo'] as const,
};

const persistenciaTipoOrden = {
    key: 'catalogo_tipoOrden',
    storage,
    whitelist: ['tipoOrdenCombo'] as const,
};

const persistenciaTipoExploracion = {
    key: 'catalogo_tipoExploracion',
    storage,
    whitelist: ['tiposExploracionCombo'] as const,
};

const persistenciaTipoEdadMedida = {
    key: 'catalogo_tipoEdadMedida',
    storage,
    whitelist: ['tipoEdadMedidaCombo'] as const,
};

const persistenciaTipoFragmentacion = {
    key: 'catalogo_tipoFragmentacion',
    storage,
    whitelist: ['tipoFragmentacionCombo'] as const,
};

const persistenciaTipoMetodoInterpretacion = {
    key: 'catalogo_tipoMetodoInterpretacion',
    storage,
    whitelist: ['tipoMetodoInterpretacionCombo'] as const,
};

const persistenciaMedico = {
    key: 'catalogo_medico',
    storage,
    whitelist: ['medicoCombo'] as const,
};

const persistenciaLugarAtencion = {
    key: 'catalogo_lugarAtencion',
    storage,
    whitelist: ['lugarAtentcionCombo'] as const,
};

const persistenciaTipoOrigen = {
    key: 'catalogo_tipoOrigen',
    storage,
    whitelist: ['tipoOrigenCombo'] as const,
};

const persistenciaTurno = {
    key: 'catalogo_turno',
    storage,
    whitelist: ['turnoCombo'] as const,
};

const persistenciaRecepcion = {
    key: 'catalogo_recepcion',
    storage,
    whitelist: ['recepcionCombo'] as const,
};

const persistenciaEnvioOrdenes = {
    key: 'catalogo_envioOrdenes',
    storage,
    whitelist: ['envioOrdenesCombo'] as const,
};

const persistenciaEnvioResultados = {
    key: 'catalogo_envioResultados',
    storage,
    whitelist: ['envioResultadosCombo'] as const,
};

const persistenciaConexionUnidadMedica = {
    key: 'catalogo_conexionUnidadMedica',
    storage,
    whitelist: ['conexionUnidadMedicaCombo'] as const,
};

const persistenciaEncuestaSeccion = {
    key: 'catalogo_encuestaSeccion',
    storage,
    whitelist: ['encuestaSeccionCombo'] as const,
};

const persistenciaDocumentos = {
    key: 'catalogo_documentos',
    storage,
    whitelist: ['documentosCombo'] as const,
};

const persistenciaDonador = {
    key: 'catalogo_donador',
    storage,
    whitelist: ['donadorCombo'] as const,
};

const persistenciaTipoDerechoHabiente = {
    key: 'catalogo_tipoDerechoHabiente',
    storage,
    whitelist: ['tipoDerechoHabienteCombo'] as const,
};

const persistenciaTipoDonador = {
    key: 'catalogo_tipoDonador',
    storage,
    whitelist: ['tipoDonadorCombo'] as const,
};

const persistenciaProcedencia = {
    key: 'catalogo_procedencia',
    storage,
    whitelist: ['procedenciaCombo'] as const,
};

const persistenciaEscolaridad = {
    key: 'catalogo_escolaridad',
    storage,
    whitelist: ['escolaridadesCombo'] as const,
};

const persistenciaReligiones = {
    key: 'catalogo_religiones',
    storage,
    whitelist: ['religionesCombo'] as const,
};

const persistenciaOcupaciones = {
    key: 'catalogo_ocupaciones',
    storage,
    whitelist: ['ocupacionesCombo'] as const,
};

const persistenciaLocalidad = {
    key: 'catalogo_localidad',
    storage,
    whitelist: ['localidadesCombo'] as const,
};

const persistenciaGrupoRH = {
    key: 'catalogo_grupo_rh',
    storage,
    whitelist: ['grupoRhCombo'] as const,
};

const persistenciaGrupoSanguineo = {
    key: 'catalogo_grupo_sanguineo',
    storage,
    whitelist: ['grupoSanguineoCombo'] as const,
};

const persistenciaTipoDonacion = {
    key: 'catalogo_tipo_donacion',
    storage,
    whitelist: ['tipoDonacionCombo'] as const,
};

const persistenciaTipoExtraccion = {
    key: 'catalogo_tipo_extraccion',
    storage,
    whitelist: ['tipoExtraccionCombo'] as const,
};

const persistenciaTipoEnvio = {
    key: 'catalogo_tipo_envio',
    storage,
    whitelist: ['tipoEnvioCombo'] as const,
};

const persistenciaTipoTransporte = {
    key: 'catalogo_tipo_transporte',
    storage,
    whitelist: ['tipoTransporteCombo'] as const,
};

export const catalogosReducers = combineReducers({
    almacenReducer: almacenSlice.reducer,
    analitoReducer: persistReducer(persistenciaAnalito, analitoSlice.reducer),
    anticoagulanteReducer: persistReducer(persistenciaAnticoagulante, anticoagulanteSlice.reducer),
    articulosInsumoReducer: articulosInsumoSlice.reducer,
    cajonesReducer: persistReducer(persistenciaCajon, cajonesSlice.reducer),
    claveIntegradorReducer: persistReducer(
        persistenciaClaveIntegrador,
        claveIntegradorSlice.reducer,
    ),
    componenteReducer: persistReducer(persistenciaComponente, componenteSlice.reducer),
    configuracionReducer: configuracionSlice.reducer,
    conexionUnidadMedicaReducer: persistReducer(
        persistenciaConexionUnidadMedica,
        conexionUnidadMedicaSlice.reducer,
    ),
    conectorReducer: conectorSlice.reducer,
    controlAnalisisReducer: controlAnalisisSlice.reducer,
    controlReducer: controlSlice.reducer,
    controlCodigoReducer: controlCodigoSlice.reducer,
    controlMascaraReducer: controlmascaraSlice.reducer,
    convenioReducer: convenioSlice.reducer,
    dedoReducer: dedoSlice.reducer,
    delegacionReducer: persistReducer(persistenciaDelegacion, delegacionSlice.reducer),
    devolucionesReducer: devolucionesSlice.reducer,
    diagnosticoReducer: diagnosticoSlice.reducer,
    documentosReducer: persistReducer(persistenciaDocumentos, documentosSlice.reducer),
    donadorReducer: persistReducer(persistenciaDonador, donadorSlice.reducer),
    encuestaReducer: encuestaSlice.reducer,
    encuestaSeccionReducer: persistReducer(
        persistenciaEncuestaSeccion,
        encuestaSeccionSlice.reducer,
    ),
    empresaReducer: empresaSlice.reducer,
    envioOrdenesReducer: persistReducer(persistenciaEnvioOrdenes, envioOrdenesSlice.reducer),
    envioResultadosReducer: persistReducer(
        persistenciaEnvioResultados,
        envioResultadosSlice.reducer,
    ),
    equipoParametroReducer: equipoLISAnalitoSlice.reducer,
    fallaEquipoLISReducer: fallaEquipoLISSlice.reducer,
    equipoReducer: persistReducer(persistenciaEquipoLIS, equipoSlice.reducer),
    escolaridadReducer: persistReducer(persistenciaEscolaridad, escolaridadSlice.reducer),
    especialidadesReducer: persistReducer(persistenciaEspecialidad, especialidadSlice.reducer),
    estadoReducer: persistReducer(persistenciaEstado, estadoSlice.reducer),
    estadosCivilReducer: estadosCivilSlice.reducer,
    estudioReducer: persistReducer(persistenciaEstudio, estudioSlice.reducer),
    exploracionReducer: exploracionSlice.reducer,
    grupoResultadoReferanciasReducer: grupoResultadoReferenciasSlice.reducer,
    grupoRHReducer: persistReducer(persistenciaGrupoRH, grupoRHSlice.reducer),
    grupoSanguineoReducer: persistReducer(persistenciaGrupoSanguineo, grupoSanguineoSlice.reducer),
    indicacionReducer: persistReducer(persistenciaIndicacion, indicacionSlice.reducer),
    irradiacionesReducer: irradiacionesSlice.reducer,
    interpretacionesTablaReducer: interpretacionesTablaSlice.reducer,
    interpretacionesRangoReducer: interpretacionesRangoSlice.reducer,
    interpretacionesTextoReducer: interpretacionesTextoSlice.reducer,
    localidadReducer: persistReducer(persistenciaLocalidad, localidadSlice.reducer),
    lugarAtencionReducer: persistReducer(persistenciaLugarAtencion, lugarAtencionSlice.reducer),
    mascaraReducer: mascaraSlice.reducer,
    medicoReducer: persistReducer(persistenciaMedico, medicoSlice.reducer),
    medidaReducer: medidaSlice.reducer,
    motivoRechazoReducer: persistReducer(persistenciaMotivoRechazo, motivoRechazoSlice.reducer),
    motivoSalidaReducer: motivoSalidaSlice.reducer,
    municipioReducer: persistReducer(persistenciaMunicipio, municipioSlice.reducer),
    ocupacionReducer: persistReducer(persistenciaOcupaciones, ocupacionSlice.reducer),
    pacienteReducer: persistReducer(persistenciaPaciente, pacienteSlice.reducer),
    paisReducer: persistReducer(persistenciaPais, paisSlice.reducer),
    parentescoReducer: parentescoSlice.reducer,
    posicionesReducer: posicionesSlice.reducer,
    procedenciaReducer: persistReducer(persistenciaProcedencia, procedenciaSlice.reducer),
    puestoReducer: persistReducer(persistenciaPuesto, puestoSlice.reducer),
    racksReducer: racksSlice.reducer,
    recepcionReducer: persistReducer(persistenciaRecepcion, recepcionSlice.reducer),
    reglasInterpretacionesReducer: reglasInterpretacionesSlice.reducer,
    religionesReducer: persistReducer(persistenciaReligiones, religionesSlice.reducer),
    resultadoCalidadReducer: resultadoCalidadSlice.reducer,
    seccionReducer: persistReducer(persistenciaSeccion, seccionSlice.reducer),
    sexoReducer: persistReducer(persistenciaSexo, sexoSlice.reducer),
    tipoDatoReducer: persistReducer(persistenciaTipoDato, tipoDatoSlice.reducer),
    tipoDatoRespuestaReducer: persistReducer(
        persistenciaTipoDatoRespuesta,
        tipoDatoRespuestaSlice.reducer,
    ),
    tipoDonacionReducer: persistReducer(persistenciaTipoDonacion, tipoDonacionSlice.reducer),
    tipoDonadorReducer: persistReducer(persistenciaTipoDonador, tipoDonadorSlice.reducer),
    tipoDerechoHabienteReducer: persistReducer(
        persistenciaTipoDerechoHabiente,
        tipoDerechoHabienteSlice.reducer,
    ),
    tipoEdadMedidaReducer: persistReducer(persistenciaTipoEdadMedida, tipoEdadMedidaSlice.reducer),
    tipoEnvioReducer: persistReducer(persistenciaTipoEnvio, tipoEnvioSlice.reducer),
    tipoExtraccionReducer: persistReducer(persistenciaTipoExtraccion, tipoExtraccionSlice.reducer),
    tipoExploracionReducer: persistReducer(
        persistenciaTipoExploracion,
        tipoExploracionSlice.reducer,
    ),
    tipoFragmentacionReducer: persistReducer(
        persistenciaTipoFragmentacion,
        tipoFragmentacionSlice.reducer,
    ),
    tipoProcesamientoReducer: persistReducer(
        persistenciaTipoProcesamiento,
        tipoProcesamientoSlice.reducer,
    ),
    tipoRechazoReducer: persistReducer(persistenciaTipoRechazo, tipoRechazoSlice.reducer),
    tipoMetodoInterpretacionReducer: persistReducer(
        persistenciaTipoMetodoInterpretacion,
        tipoMetodoInterpretacionSlice.reducer,
    ),
    tipoMovimientoReducer: persistReducer(persistenciaTipoMovimientos, tipoMovimientoSlice.reducer),
    tipoOrdenReducer: persistReducer(persistenciaTipoOrden, tipoOrdenSlice.reducer),
    tipoOrigenReducer: persistReducer(persistenciaTipoOrigen, tipoOrigenSlice.reducer),
    tipoTransporteReducer: persistReducer(persistenciaTipoTransporte, tipoTransporteSlice.reducer),
    tipoUnidadMedicaReducer: persistReducer(
        persistenciaTipoUnidadMedica,
        tipoUnidadMedicaSlice.reducer,
    ),
    tipoUsoTerapeuticoReducer: tipousoterapeuticoSlice.reducer,
    tanquesReducer: persistReducer(persistenciaTanque, tanquesSlice.reducer),
    turnoReducer: persistReducer(persistenciaTurno, turnoSlice.reducer),
    unidadMedicaReducer: persistReducer(persistenciaUnidadMedica, unidadMedicaSlice.reducer),
    unidadMedidaReducer: persistReducer(persistenciaUnidadMedida, unidadMedidaSlice.reducer),
    usuarioInternoReducer: persistReducer(persistenciaUsuarioInterno, usuarioInternoSlice.reducer),
    vacacionesUsuarioInternoReducer: vacacionesUsuarioInternoSlice.reducer,
});
