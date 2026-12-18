import { all, fork } from 'redux-saga/effects';

import { watchAlmacenSaga } from './almacen/almacenSaga';
import { watchAnalitoSagas } from './analito/analitoSaga';
import { watchAnticoagulanteSagas } from './anticoagulante/anticoagulanteSaga';
import { watchArticulosInsumoSagas } from './articulosInsumo/articulosInsumoSaga';
import { watchCajonesSagas } from './cajones/cajonSaga';
import { watchComponenteSagas } from './componente/componenteSaga';
import { watchConectorSagas } from './conector/conectorSaga';
import { watchConfiguracionSagas } from './configuracion/configuracionSaga';
import { watchControlAnalisisSagas } from './controlAnalisis/controlAnalisisSaga';
import { watchControlSagas } from './control/controlSaga';
import { watchControlCodigoSagas } from './controlCodigo/controlCodigoSaga';
import { watchConexionUnidadMedicaSaga } from './conexionUnidadMedica/conexionUnidadMedicaSaga';
import { watchConfiguracionImpresionesSaga } from 'store/sagas/dashboard/configuracionImpresiones/configuracionImpresionesSaga';
import { watchControlMascarasSagas } from './controlMascara/controlMascaraSaga';
import { watchConvenioSagas } from './convenio/convenioSaga';
import { watchDedoSagas } from './dedo/dedoSaga';
import { watchDelegacionSagas } from './delegacion/delegacionSaga';
import { watchDevolucionSagas } from './devoluciones/devolucionesSaga';
import { watchDiagnosticoSagas } from './diagnostico/diagnosticoSaga';
import { watchDocumentsSagas } from './documents/documentSaga';
import { watchDonadorSagas } from './donador/donadorSaga';
import { watchEncuestaSagas } from './encuesta/encuestaSaga';
import { watchEncuestaSeccionSagas } from './encuestaSeccion/encuestaSeccionSaga';
import { watchEmpresaSagas } from './empresa/empresaSaga';
import { watchEnvioOrdenesSagas } from './envioOrdenes/envioOrdenesSaga';
import { watchEnvioResultadosSagas } from './envioResultados/envioResultadosSaga';
import { watchEquipoLISAnalitoSagas } from './equipoLISAnalito/equipoLISAnalitoSaga';
import { watchFallaEquipoLISSagas } from './fallaEquipoLIS/fallaEquipoLISSaga';
import { watchEquipoSagas } from './equipo/equipoSaga';
import { watchEscolaridadesSagas } from './escolaridades/escolaridadesSaga';
import { watchEspecialidadesSagas } from './especialidades/especialidadSaga';
import { watchEstadoCivilSagas } from './estadosCivil/estadoCivilSaga';
import { watchEstadoSagas } from './estado/estadoSaga';
import { watchEstudioSagas } from './estudio/estudioSaga';
import { watchExploracionSagas } from './exploracion/exploracionSaga';
import { watchGrupoResultadoReferenciasSagas } from './grupoResultadoReferencias/grupoResultadoReferenciasSaga';
import { watchGrupoRHSagas } from './grupoRH/grupoRHSaga';
import { watchGrupoSanguineoSagas } from './grupoSanguineo/grupoSanguineoSaga';
import { watchIndicacionSagas } from './indicacion/indicacionSaga';
import { watchIrradiacionesSagas } from './irradiaciones/irradiacionSaga';
import { watchInterpretacionesRangoSaga } from './interpretacionesRango/interpretacionesRangoSaga';
import { watchInterpretacionesTablaSaga } from './interpretacionesTabla/interpretacionesTablaSaga';
import { watchInterpretacionesTextoSaga } from './interpretacionesTexto/interpretacionesTextoSaga';
import { watchLocalidadSagas } from './localidad/localidadSaga';
import { watchLugarAtencionSagas } from './lugarAtencion/lugarAtencionSaga';
import { watchMascaraSagas } from './mascara/mascaraSaga';
import { watchMedicoSagas } from './medico/medicoSaga';
import { watchMedidaSagas } from './medida/medidaSaga';
import { watchMotivoRechazoSagas } from './motivoRechazo/motivoRechazoSaga';
import { watchMotivoSalidaSagas } from './motivoSalida/motivoSalidaSaga';
import { watchMunicipioSagas } from './municipio/municipioSaga';
import { watchOcupacionSagas } from './ocupaciones/ocupacionSaga';
import { watchPaisSagas } from './pais/paisSaga';
import { watchParentescoSagas } from './parentesco/parentescoSaga';
import { watchPosicionesSagas } from './posiciones/posicionSaga';
import { watchProcedenciaSagas } from './procedencia/procedenciaSaga';
import { watchPuestoSagas } from './puesto/puestoSaga';
import { watchRacksSagas } from './racks/rackSaga';
import { watchReglasInterpretacionesSagas } from './reglasInterpretaciones/reglasInterpretacionesSaga';
import { watchReligionSagas } from './religiones/religionesSaga';
import { watchResultadoCalidadSagas } from './resultadoCalidad/resultadoCalidadSaga';
import { watchSeccionSagas } from './seccion/seccionSaga';
import { watchSexoSagas } from './sexo/sexoSaga';
import { watchTipoDonacionSagas } from './tipoDonaciones/tipoDonacionesSaga';
import { watchTipoExtraccionSagas } from './tipoExtraccion/tipoExtraccionSaga';
import { watchTipoTransporteSagas } from './tipotransporte/tipoTransporteSaga';
import { watchTipoMovimientoSagas } from './tipoMovimiento/tipoMovimientoSaga';
import { watchTipoUsoTerapeuticoSagas } from './tipousoterapeutico/tipoUsoTerapeuticoSaga';
import { watchTanquesSagas } from './tanques/tanqueSaga';
import { watchTurnoSagas } from './turno/turnoSaga';
import { watchUnidadMedicaSagas } from './unidadMedica/unidadMedicaSaga';
import { watchUnidadMedidaSagas } from './unidadMedida/unidadMedidaSaga';
import { watchVacacionesUsuarioInternoSaga } from './vacacionesUsuarioInterno/vacacionesUsuarioInternoSaga';
import { watchPacienteSagas } from './paciente/pacienteSaga';

export function* watchCatalogosSagas() {
    yield all([
        fork(watchAlmacenSaga),
        fork(watchAnalitoSagas),
        fork(watchAnticoagulanteSagas),
        fork(watchArticulosInsumoSagas),
        fork(watchCajonesSagas),
        fork(watchConexionUnidadMedicaSaga),
        fork(watchComponenteSagas),
        fork(watchConectorSagas),
        fork(watchConfiguracionSagas),
        fork(watchControlAnalisisSagas),
        fork(watchControlSagas),
        fork(watchControlCodigoSagas),
        fork(watchConfiguracionImpresionesSaga),
        fork(watchControlMascarasSagas),
        fork(watchConvenioSagas),
        fork(watchDedoSagas),
        fork(watchDelegacionSagas),
        fork(watchDevolucionSagas),
        fork(watchDiagnosticoSagas),
        fork(watchDocumentsSagas),
        fork(watchDonadorSagas),
        fork(watchEncuestaSagas),
        fork(watchEncuestaSeccionSagas),
        fork(watchEmpresaSagas),
        fork(watchEnvioResultadosSagas),
        fork(watchEnvioOrdenesSagas),
        fork(watchEquipoLISAnalitoSagas),
        fork(watchFallaEquipoLISSagas),
        fork(watchEquipoSagas),
        fork(watchEscolaridadesSagas),
        fork(watchEspecialidadesSagas),
        fork(watchEstadoCivilSagas),
        fork(watchEstadoSagas),
        fork(watchEstudioSagas),
        fork(watchExploracionSagas),
        fork(watchGrupoResultadoReferenciasSagas),
        fork(watchGrupoRHSagas),
        fork(watchGrupoSanguineoSagas),
        fork(watchIndicacionSagas),
        fork(watchIrradiacionesSagas),
        fork(watchInterpretacionesTablaSaga),
        fork(watchInterpretacionesRangoSaga),
        fork(watchInterpretacionesTextoSaga),
        fork(watchLocalidadSagas),
        fork(watchLugarAtencionSagas),
        fork(watchMascaraSagas),
        fork(watchMedicoSagas),
        fork(watchMedidaSagas),
        fork(watchMotivoRechazoSagas),
        fork(watchMotivoSalidaSagas),
        fork(watchMunicipioSagas),
        fork(watchOcupacionSagas),
        fork(watchPacienteSagas),
        fork(watchPaisSagas),
        fork(watchParentescoSagas),
        fork(watchPosicionesSagas),
        fork(watchProcedenciaSagas),
        fork(watchPuestoSagas),
        fork(watchRacksSagas),
        fork(watchReglasInterpretacionesSagas),
        fork(watchReligionSagas),
        fork(watchResultadoCalidadSagas),
        fork(watchSeccionSagas),
        fork(watchSexoSagas),
        fork(watchTipoDonacionSagas),
        fork(watchTipoExtraccionSagas),
        fork(watchTipoMovimientoSagas),
        fork(watchTipoTransporteSagas),
        fork(watchTipoUsoTerapeuticoSagas),
        fork(watchTanquesSagas),
        fork(watchTurnoSagas),
        fork(watchUnidadMedicaSagas),
        fork(watchUnidadMedidaSagas),
        fork(watchVacacionesUsuarioInternoSaga),
    ]);
}
