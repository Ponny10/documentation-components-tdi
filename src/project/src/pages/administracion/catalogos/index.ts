import { lazy, memo } from 'react';

const AlmacenPage = lazy(() => import('pages/administracion/catalogos/almacen'));
const AnalitoPage = lazy(() => import('pages/administracion/catalogos/analito'));
const AnticoagulantePage = lazy(() => import('pages/administracion/catalogos/anticoagulante'));
const ArticulosInsumoPage = lazy(() =>
    import('pages/administracion/catalogos/articulosInsumo').then(({ ArticulosInsumo }) => ({
        default: ArticulosInsumo,
    })),
);
const CajonesPage = lazy(() => import('pages/administracion/catalogos/cajones'));
const ComponentePage = lazy(() => import('pages/administracion/catalogos/componente'));
const ConectorPage = lazy(() => import('pages/administracion/catalogos/conector'));
const ConfiguracionPage = lazy(() =>
    import('pages/administracion/catalogos/configuracion').then(({ Configuracion }) => ({
        default: Configuracion,
    })),
);
const ConexionUnidadMedicaPage = lazy(() => import('pages/administracion/catalogos/conexionUnidadMedica'));
const ControlMascaraPage = lazy(() => import('pages/administracion/catalogos/controlMascara'));
const ConvenioPage = lazy(() => import('pages/administracion/catalogos/convenio'));
const DedoPage = lazy(() => import('pages/administracion/catalogos/dedo'));
const DelegacionesPage = lazy(() => import('pages/administracion/catalogos/delegacion'));
const DevolucionesPage = lazy(() => import('pages/administracion/catalogos/devoluciones'));
const DiagnosticoPage = lazy(() => import('pages/administracion/catalogos/diagnostico'));
const DocumentosPage = lazy(() => import('pages/administracion/catalogos/documentos'));
const DonadorPage = lazy(() => import('pages/administracion/catalogos/donador'));
const EncuestaPage = lazy(() =>
    import('pages/administracion/catalogos/encuesta').then(({ Encuesta }) => ({
        default: Encuesta,
    })),
);
const EncuestaSeccionPage = lazy(() => import('pages/administracion/catalogos/encuestaSeccion'));
const EnvioOrdenesPage = lazy(() => import('pages/administracion/catalogos/envioOrdenes'));
const EnvioResultadosPage = lazy(() => import('pages/administracion/catalogos/envioResultados'));
const EquipoPage = lazy(() =>
    import('pages/administracion/catalogos/equipo').then(({ Equipo }) => ({
        default: Equipo,
    })),
);
const EquipoParametroPage = lazy(() =>
    import('pages/administracion/catalogos/equipoLISAnalito').then(({ EquipoParametro }) => ({
        default: EquipoParametro,
    })),
);
const EscolaridadesPage = lazy(() => import('pages/administracion/catalogos/escolaridades'));
const EspecialidadesPage = lazy(() => import('pages/administracion/catalogos/especialidades'));
const FallaEquipoLISPage = lazy(() => import('pages/administracion/catalogos/fallaEquipoLIS'));
const EstadoCivilPage = lazy(() => import('pages/administracion/catalogos/estadosCivil'));
const EstadosPage = lazy(() => import('pages/administracion/catalogos/estado'));
const EstudioPage = lazy(() => import('pages/administracion/catalogos/estudio'));
const ExploraciónPage = lazy(() => import('pages/administracion/catalogos/exploracion'));
const GrupoResultadoReferenciaPage = lazy(() => import('pages/administracion/catalogos/grupoResultadoReferencia'));
const GrupoRHPage = lazy(() => import('pages/administracion/catalogos/grupoRH'));
const GrupoSanguineoPage = lazy(() => import('pages/administracion/catalogos/grupoSanguineo'));
const IndicacionPage = lazy(() => import('pages/administracion/catalogos/indicacion'));
const IrradiacionesPage = lazy(() => import('pages/administracion/catalogos/irradiaciones'));
const InterpretacionesRangoPage = lazy(() => import('pages/administracion/catalogos/interpretacionesRango'));
const interpretacionesTablaPage = lazy(() => import('pages/administracion/catalogos/interpretacionesTabla'));
const InterpretacionesTextoPage = lazy(() => import('pages/administracion/catalogos/interpretacionesTexto'));
const LocalidadPage = lazy(() => import('pages/administracion/catalogos/localidad'));
const LugarAtencionPage = lazy(() => import('pages/administracion/catalogos/lugarAtencion'));
const MascaraPage = lazy(() => import('pages/administracion/catalogos/mascara'));
const MedicoPage = lazy(() => import('pages/administracion/catalogos/medico'));
const MedidaPage = lazy(() => import('pages/administracion/catalogos/medida'));
const MotivoRechazoPage = lazy(() => import('pages/administracion/catalogos/motivoRechazo'));
const MotivoSalidaPage = lazy(() => import('pages/administracion/catalogos/motivoSalida'));
const MunicipioPage = lazy(() => import('pages/administracion/catalogos/municipio'));
const OcupacionPage = lazy(() => import('pages/administracion/catalogos/ocupaciones'));
const PaisPage = lazy(() =>
    import('pages/administracion/catalogos/pais').then(({ Pais }) => ({ default: Pais })),
);
const ParentescoPage = lazy(() => import('pages/administracion/catalogos/parentescos'));
const PacientePage = lazy(() => import('pages/administracion/catalogos/paciente'));
const PosicionesPage = lazy(() => import('pages/administracion/catalogos/posiciones'));
const ProcedenciaPage = lazy(() => import('pages/administracion/catalogos/procedencia'));
const PuestoPage = lazy(() => import('pages/administracion/catalogos/puesto'));
const RacksPage = lazy(() => import('pages/administracion/catalogos/racks'));
const ReligionesPage = lazy(() => import('pages/administracion/catalogos/religiones'));
const SeccionPage = lazy(() => import('pages/administracion/catalogos/seccion'));
const SexoPage = lazy(() => import('pages/administracion/catalogos/sexo'));
const TipoDonacionesPage = lazy(() => import('pages/administracion/catalogos/tipoDonaciones'));
const TipoExtraccionesPage = lazy(() => import('pages/administracion/catalogos/tipoExtraccion'));
const TipoTransportePage = lazy(() => import('pages/administracion/catalogos/tipoTransporte'));
const TipoMovimientoPage = lazy(() =>
    import('pages/administracion/catalogos/tipoMovimiento').then(({ TipoMovimiento }) => ({
        default: TipoMovimiento,
    })),
);
const TipoUsoTerapeuticoPage = lazy(() => import('pages/administracion/catalogos/tipousoTerapeutico'));
const TanquesPage = lazy(() => import('pages/administracion/catalogos/tanques'));
const turnopage = lazy(() => import('pages/administracion/catalogos/turno'));
const UnidadMedicaPage = lazy(() => import('pages/administracion/catalogos/unidadMedica'));
const UnidadMedidaPage = lazy(() => import('pages/administracion/catalogos/unidadMedida'));
const VacacionesUsuarioInternoPage = lazy(() => import('pages/administracion/catalogos/vacacionesUsuarioInterno'));

const Almacen = memo(AlmacenPage);
const Analito = memo(AnalitoPage);
const Anticoagulante = memo(AnticoagulantePage);
const ArticulosInsumo = memo(ArticulosInsumoPage);
const Cajones = memo(CajonesPage);
const Componente = memo(ComponentePage);
const Conector = memo(ConectorPage);
const Configuracion = memo(ConfiguracionPage);
const ConexionUnidadMedica = memo(ConexionUnidadMedicaPage);
const ControlMascara = memo(ControlMascaraPage);
const Convenio = memo(ConvenioPage);
const Dedo = memo(DedoPage);
const Delegaciones = memo(DelegacionesPage);
const Devoluciones = memo(DevolucionesPage);
const Diagnostico = memo(DiagnosticoPage);
const Documentos = memo(DocumentosPage);
const Donador = memo(DonadorPage);
const Encuesta = memo(EncuestaPage);
const EncuestaSeccion = memo(EncuestaSeccionPage);
const EnvioOrdenes = memo(EnvioOrdenesPage);
const EnvioResultados = memo(EnvioResultadosPage);
const Equipo = memo(EquipoPage);
const EquipoParametro = memo(EquipoParametroPage);
const FallaEquipoLIS = memo(FallaEquipoLISPage);
const Escolaridades = memo(EscolaridadesPage);
const Especialidades = memo(EspecialidadesPage);
const EstadoCivil = memo(EstadoCivilPage);
const Estados = memo(EstadosPage);
const Estudio = memo(EstudioPage);
const Exploración = memo(ExploraciónPage);
const GrupoResultadoReferencia = memo(GrupoResultadoReferenciaPage);
const GrupoRH = memo(GrupoRHPage);
const GrupoSanguineo = memo(GrupoSanguineoPage);
const Indicacion = memo(IndicacionPage);
const Irradiaciones = memo(IrradiacionesPage);
const InterpretacionesRango = memo(InterpretacionesRangoPage);
const InterpretacionesTabla = memo(interpretacionesTablaPage);
const InterpretacionesTexto = memo(InterpretacionesTextoPage);
const Localidades = memo(LocalidadPage);
const LugarAtencion = memo(LugarAtencionPage);
const Mascara = memo(MascaraPage);
const Medico = memo(MedicoPage);
const Medida = memo(MedidaPage);
const MotivoRechazo = memo(MotivoRechazoPage);
const MotivoSalida = memo(MotivoSalidaPage);
const Municipio = memo(MunicipioPage);
const Ocupaciones = memo(OcupacionPage);
const Pais = memo(PaisPage);
const Parentesco = memo(ParentescoPage);
const Paciente = memo(PacientePage);
const Posiciones = memo(PosicionesPage);
const Procedencia = memo(ProcedenciaPage);
const Puesto = memo(PuestoPage);
const Racks = memo(RacksPage);
const Religiones = memo(ReligionesPage);
const Seccion = memo(SeccionPage);
const Sexo = memo(SexoPage);
const TipoDonaciones = memo(TipoDonacionesPage);
const TipoExtracciones = memo(TipoExtraccionesPage);
const TipoTransportes = memo(TipoTransportePage);
const TipoMovimiento = memo(TipoMovimientoPage);
const TipoUsoTerapeuticos = memo(TipoUsoTerapeuticoPage);
const Tanques = memo(TanquesPage);
const Turno = memo(turnopage);
const UnidadMedica = memo(UnidadMedicaPage);
const UnidadMedida = memo(UnidadMedidaPage);
const VacacionesUsuarioInterno = memo(VacacionesUsuarioInternoPage);

export default {
    Almacen,
    Analito,
    Anticoagulante,
    ArticulosInsumo,
    Cajones,
    Componente,
    Conector,
    Configuracion,
    ConexionUnidadMedica,
    ControlMascara,
    Convenio,
    Dedo,
    Delegaciones,
    Devoluciones,
    Diagnostico,
    Documentos,
    Donador,
    Encuesta,
    EncuestaSeccion,
    EnvioOrdenes,
    EnvioResultados,
    Equipo,
    EquipoParametro,
    FallaEquipoLIS,
    Escolaridades,
    Especialidades,
    EstadoCivil,
    Estados,
    Estudio,
    Exploración,
    GrupoResultadoReferencia,
    GrupoRH,
    GrupoSanguineo,
    Indicacion,
    Irradiaciones,
    InterpretacionesRango,
    InterpretacionesTabla,
    InterpretacionesTexto,
    Localidades,
    LugarAtencion,
    Mascara,
    Medico,
    Medida,
    MotivoRechazo,
    MotivoSalida,
    Municipio,
    Ocupaciones,
    Pais,
    Parentesco,
    Paciente,
    Posiciones,
    Procedencia,
    Puesto,
    Racks,
    Religiones,
    Seccion,
    Sexo,
    TipoDonaciones,
    TipoExtracciones,
    TipoTransportes,
    TipoMovimiento,
    TipoUsoTerapeuticos,
    Tanques,
    Turno,
    UnidadMedica,
    UnidadMedida,
    VacacionesUsuarioInterno,
};
