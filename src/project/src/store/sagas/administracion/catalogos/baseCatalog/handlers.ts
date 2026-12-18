import { put } from 'redux-saga/effects';

import { actions } from 'store/slices';

export const handlersCatalogs: Record<string, (data: _CatalogEntry) => any> = {
    Analito: function* (data) {
        yield put(actions.administracion.catalogos.analitoActions.setAnalitoCombo(data));
    },
    Anticoagulante: function* (data) {
        yield put(
            actions.administracion.catalogos.anticoagulanteActions.setAnticoagulanteCombo(data),
        );
    },
    ClaveIntegrador: function* (data) {
        yield put(
            actions.administracion.catalogos.claveIntegradorActions.setClaveIntegradorCombo(data),
        );
    },
    ConexionUnidadMedica: function* (data) {
        yield put(
            actions.administracion.catalogos.conexionUnidadMedicaActions.setConexionUnidadMedicaCombo(
                data,
            ),
        );
    },
    Convenio: function* (data) {
        yield put(actions.administracion.catalogos.convenioActions.setConvenioCombo(data));
    },
    Componente: function* (data) {
        yield put(actions.administracion.catalogos.componenteActions.setComponentes(data));
    },
    Delegacion: function* (data) {
        yield put(actions.administracion.catalogos.delegacionActions.setDelegacionCombo(data));
    },
    Documento: function* (data) {
        yield put(actions.administracion.catalogos.documentosActions.setDocumentosCombo(data));
    },
    EncuestaSeccionCatalogo: function* (data) {
        yield put(
            actions.administracion.catalogos.encuestaSeccionActions.setEncuestaSeccionCombo(data),
        );
    },
    EnvioOrdenes: function* (data) {
        yield put(actions.administracion.catalogos.envioOrdenesActions.setEnvioOrdenesCombo(data));
    },
    EnvioResultados: function* (data) {
        yield put(
            actions.administracion.catalogos.envioResultadosActions.setEnvioResultadosCombo(data),
        );
    },
    Escolaridad: function* (data) {
        yield put(actions.administracion.catalogos.escolaridadActions.setEscolaridadesCombo(data));
    },
    Especialidad: function* (data) {
        yield put(
            actions.administracion.catalogos.especialidadActions.setEspecialidadesCombo(data),
        );
    },
    EstadoCivil: function* (data) {
        yield put(
            actions.administracion.catalogos.estadosCivilActions.setEstadosCivilesCombo(data),
        );
    },
    EquipoLIS: function* (data) {
        yield put(actions.administracion.catalogos.equipoActions.setComboEquipoLIS(data));
    },
    Estado: function* (data) {
        yield put(actions.administracion.catalogos.estadoActions.setEstadoCombo(data));
    },
    Tanque: function* (data) {
        yield put(actions.administracion.catalogos.tanquesActions.setTanqueCombo(data));
    },
    Estudio: function* (data) {
        yield put(actions.administracion.catalogos.estudioActions.setComboEstudio(data));
    },
    GrupoRH: function* (data) {
        yield put(actions.administracion.catalogos.grupoRHActions.setGrupoRHCombo(data));
    },
    GrupoSanguineo: function* (data) {
        yield put(
            actions.administracion.catalogos.grupoSanguineoActions.setGrupoSanguineoCombo(data),
        );
    },
    GrupoResultadoReferencia: function* (data) {
        yield put(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.setGrupoResultadoReferenciasCombo(
                data,
            ),
        );
    },
    GrupoResultadoReferencias: function* (data) {
        yield put(
            actions.administracion.catalogos.grupoResultadoReferenciasActions.setGrupoResultadoReferenciasCombo(
                data,
            ),
        );
    },
    TanquesCajones: function* (data) {
        yield put(actions.administracion.catalogos.cajonesActions.setCajonCombo(data));
    },
    Indicacion: function* (data) {
        yield put(actions.administracion.catalogos.indicacionActions.setIndicacionesCombo(data));
    },
    LugaresAtencion: function* (data) {
        yield put(
            actions.administracion.catalogos.lugarAtencionActions.setLugarAtencionCombo(data),
        );
    },
    Medico: function* (data) {
        yield put(actions.administracion.catalogos.medicoActions.setMedicoCombo(data));
    },
    MotivoRechazo: function* (data) {
        yield put(
            actions.administracion.catalogos.motivoRechazoActions.setMotivoRechazoCombo(data),
        );
    },
    Municipio: function* (data) {
        yield put(actions.administracion.catalogos.municipioActions.setMunicipioCombo(data));
    },
    Ocupacion: function* (data) {
        yield put(actions.administracion.catalogos.ocupacionActions.setOcupacionesCombo(data));
    },
    Pais: function* (data) {
        yield put(actions.administracion.catalogos.paisActions.setPaisCombo(data));
    },
    Paciente: function* (data) {
        yield put(actions.administracion.catalogos.pacienteActions.setPacienteCombo(data));
    },
    Parentesco: function* (data) {
        yield put(actions.administracion.catalogos.parentescoActions.setParentescoCombo(data));
    },
    Procedencia: function* (data) {
        yield put(actions.administracion.catalogos.procedenciaActions.setProcedenciaCombo(data));
    },
    Puesto: function* (data) {
        yield put(actions.administracion.catalogos.puestoActions.setComboPuesto(data));
    },
    Recepcion: function* (data) {
        yield put(actions.administracion.catalogos.recepcionActions.setRecepcionCombo(data));
    },
    ReglaInterpretaciones: function* (data) {
        yield put(
            actions.administracion.catalogos.reglasInterpretacionesActions.setReglasInterpretacionesCombo(
                data,
            ),
        );
    },
    Religion: function* (data) {
        yield put(actions.administracion.catalogos.religionActions.setReligionesCombo(data));
    },
    Seccion: function* (data) {
        yield put(actions.administracion.catalogos.seccionActions.setComboSecciones(data));
    },
    Sexo: function* (data) {
        yield put(actions.administracion.catalogos.sexoActions.setSexoCombo(data));
    },
    TipoEnvio: function* (data) {
        yield put(actions.administracion.catalogos.tipoEnvioActions.setTipoEnvioCombo(data));
    },
    TipoExtraccion: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoExtraccionActions.setTipoExtraccionCombo(data),
        );
    },
    TipoDato: function* (data) {
        yield put(actions.administracion.catalogos.tipoDatoActions.setTipoDatoCombo(data));
    },
    TipoDatoRespuesta: function* (data) {
        yield put(actions.administracion.catalogos.tipoDatoRespuestaActions.setTipoDatoCombo(data));
    },
    TipoDerechoHabiente: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoDerechoHabienteActions.setTipoDerechoHabienteCombo(
                data,
            ),
        );
    },
    TipoDonador: function* (data) {
        yield put(actions.administracion.catalogos.tipoDonadorActions.setTipoDonadorCombo(data));
    },
    TipoDonacion: function* (data) {
        yield put(actions.administracion.catalogos.tipoDonacionActions.setTipoDonacionCombo(data));
    },
    TipoRechazo: function* (data) {
        yield put(actions.administracion.catalogos.tipoRechazoActions.setTipoRechazoCombo(data));
    },
    TipoOrden: function* (data) {
        yield put(actions.administracion.catalogos.tipoOrdenActions.setTipoOrdenCombo(data));
    },
    TipoOrigen: function* (data) {
        yield put(actions.administracion.catalogos.tipoOrigenActions.setTipoOrigenCombo(data));
    },
    TipoProcesamiento: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoProcesamientoActions.setTipoProcesamientoCombo(
                data,
            ),
        );
    },
    TipoTransporte: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoTransporteActions.setTipoTransporteCombo(data),
        );
    },
    TipoUnidadMedica: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoUnidadMedicaActions.setTipoUnidadMedicaCombo(data),
        );
    },
    TipoMetodoInterpretaciones: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoMetodoInterpretacionActions.setTipoMetodoInterpretacionCombo(
                data,
            ),
        );
    },
    TipoMovimiento: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoMovimientoActions.setTipoMovimientoCombo(data),
        );
    },
    UsoTerapeutico: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoUsoTerapeuticoActions.setTipoUsoTerapeuticoCombo(
                data,
            ),
        );
    },
    TipoEdadMedida: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoEdadMedidaActions.setTipoEdadMedidaCombo(data),
        );
    },
    TipoExploracion: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoExploracionActions.setTipoExploracionCombo(data),
        );
    },
    TipoFragmentacion: function* (data) {
        yield put(
            actions.administracion.catalogos.tipoFragmentacionActions.setTipoFragmentacionCombo(
                data,
            ),
        );
    },
    Turno: function* (data) {
        yield put(actions.administracion.catalogos.turnoActions.setTurnoCombo(data));
    },
    UnidadMedida: function* (data) {
        yield put(actions.administracion.catalogos.unidadMedidaActions.setUnidadMedidas(data));
    },
    UnidadMedica: function* (data) {
        yield put(actions.administracion.catalogos.unidadMedicaActions.setUnidadMedicaCombo(data));
    },
    UsuariosInterno: function* (data) {
        yield put(
            actions.administracion.catalogos.usuarioInternoActions.setUsuarioInternoCombo(data),
        );
    },
};
