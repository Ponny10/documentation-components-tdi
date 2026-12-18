import { createElement, lazy, memo, type FC, type JSX } from 'react';
import { ensureModules, type StoreModule } from 'store/index';

const AlicuotasPage = lazy(() => import('pages/bancoDeSangre/alicuotas'));
const AlmacenBolsasPage = lazy(() => import('pages/bancoDeSangre/almacenBolsas'));
const ArticulosInsumoPage = lazy(() =>
    import('pages/administracion/catalogos/articulosInsumo').then(({ ArticulosInsumo }) => ({
        default: ArticulosInsumo,
    })),
);
const BitacoraPage = lazy(() => import('pages/seguridad/bitacora'));
const CalendarioPage = lazy(() =>
    import('pages/laboratorio/calendario/index').then(({ CalendarioPage }) => ({
        default: CalendarioPage,
    })),
);
const CanvaPage = lazy(() => import('pages/dashboard/canva'));
const CitasPage = lazy(() => import('pages/bancoDeSangre/citas'));
const ConfiguracionImpresiones = lazy(() => import('pages/dashboard/configuracionImpresiones'));
const ConfiguracionPage = lazy(() =>
    import('pages/administracion/catalogos/configuracion').then(({ Configuracion }) => ({
        default: Configuracion,
    })),
);
const ConfiguracionTokenPage = lazy(() =>
    import('pages/dashboard/configuracionToken').then(({ ConfiguracionToken }) => ({
        default: ConfiguracionToken,
    })),
);
const CongelamientoPage = lazy(() => import('pages/bancoDeSangre/congelamiento'));
const ControlCalidadControlesPage = lazy(() => import('pages/controlDeCalidad/controles'));
const ControlCalidadShiftAnalysisPage = lazy(
    () => import('pages/controlDeCalidad/analisis/shiftAnalysis'),
);
const ControlCalidadTrendingPage = lazy(() => import('pages/controlDeCalidad/analisis/trending'));
const ControlCalidadWestgardPage = lazy(() => import('pages/controlDeCalidad/analisis/westgard'));
const CrearReservacionPage = lazy(
    () => import('pages/bancoDeSangre/reservaciones/CrearReservacionPage'),
);
const CuentaAccesoPage = lazy(() =>
    import('pages/seguridad/cuentaAcceso').then(({ CuentaAcceso }) => ({
        default: CuentaAcceso,
    })),
);
const DescarteBolsasPage = lazy(() => import('pages/bancoDeSangre/descarteBolsas/index'));
const DevolucionComponentesPage = lazy(() =>
    import('pages/bancoDeSangre/devolucionComponentes').then(({ DevolucionComponentes }) => ({
        default: DevolucionComponentes,
    })),
);
const EgresosExternosPage = lazy(() =>
    import('pages/bancoDeSangre/egresosExternos').then(({ EgresosExternosPage }) => ({
        default: EgresosExternosPage,
    })),
);
const EgresosExternosPuestoSangradoPage = lazy(
    () => import('pages/bancoDeSangre/egresosExternosPuestoSangrado'),
);
const EmpresaPage = lazy(() => import('pages/administracion/empresa'));
const ExistenciasPage = lazy(() => import('pages/inventarios/existencias'));
const FragmentacionesPage = lazy(() => import('pages/bancoDeSangre/fragmentaciones'));
const FragmentacionPediatricaPage = lazy(
    () => import('pages/bancoDeSangre/fragmentacionPediatrica'),
);
const GestionFragmentacionesPage = lazy(
    () => import('pages/bancoDeSangre/fragmentaciones/GestionFragmentacionesPage'),
);
const HistoriaClinicaPage = lazy(() => import('pages/historiaClinica'));
const ImpresionMultiplePage = lazy(() => import('pages/bancoDeSangre/impresionMultiple'));
const IngresoForm = lazy(() =>
    import('pages/dashboard/ingreso/form/index').then(({ FormIngreso }) => ({
        default: FormIngreso,
    })),
);
const IngresoPageBase = lazy(() =>
    import('pages/dashboard/ingreso/home').then(({ IngresoPage }) => ({ default: IngresoPage })),
);
const IngresosExternoDashboardPage = lazy(() => import('pages/dashboard/ingresosExterno'));
const IngresosExternosPage = lazy(() => import('pages/bancoDeSangre/ingresosExternos'));
const IrradiacionPage = lazy(() => import('pages/bancoDeSangre/irradiacion'));
const Laboratorio = lazy(() =>
    import('pages/laboratorio').then(({ Laboratorio }) => ({ default: Laboratorio })),
);
const NotificacionesPage = lazy(() => import('pages/dashboard/notificaciones'));
const Orden = lazy(() =>
    import('pages/bancoDeSangre/ordenes').then(({ Orden }) => ({ default: Orden })),
);
const PerfilesPage = lazy(() => import('pages/seguridad/perfiles'));
const PerfilUsuarioPage = lazy(() =>
    import('pages/dashboard/perfilUsuario').then(({ PerfilUsuario }) => ({
        default: PerfilUsuario,
    })),
);
const PermisosPage = lazy(() => import('pages/seguridad/permisos'));
const PoolDeComponentesPage = lazy(() => import('pages/bancoDeSangre/poolDeComponentes'));
const RechazoIngresosPage = lazy(() => import('pages/bancoDeSangre/rechazoIngresos'));
const ReportesPage = lazy(() => import('pages/dashboard/reportes'));
const ReservacionesPage = lazy(() => import('pages/bancoDeSangre/reservaciones'));
const SangreReconstituidaPage = lazy(() => import('pages/bancoDeSangre/sangreReconstituida'));
const ShowIconsPage = lazy(() => import('pages/dashboard/showIcons'));
const SolicitudDashboardPage = lazy(() => import('pages/dashboard/solicitud'));
const TipoMovimientoPage = lazy(() =>
    import('pages/administracion/catalogos/tipoMovimiento').then(({ TipoMovimiento }) => ({
        default: TipoMovimiento,
    })),
);
const TransaccionesPage = lazy(() => import('pages/inventarios/transacciones'));
const TrazabilidadBolsasPage = lazy(() =>
    import('pages/bancoDeSangre/trazabilidadBolsas').then(({ TrazabilidadBolsas }) => ({
        default: TrazabilidadBolsas,
    })),
);
const UsuarioConfiguracionPage = lazy(() => import('pages/dashboard/usuarioConfiguracion'));
import CatalogoPages from 'pages/administracion/catalogos';
import ConsultaExternaPage from 'pages/consultaExterna';
const HomePage = lazy(() => import('pages/dashboard/home'));

export const Alicuotas = memo(AlicuotasPage);
export const AlmacenBolsas = memo(AlmacenBolsasPage);
export const ArticulosInsumo = memo(ArticulosInsumoPage);
export const Bitacora = memo(BitacoraPage);
export const Calendario = memo(CalendarioPage);
export const Canva = memo(CanvaPage);
export const Citas = memo(CitasPage);
export const Configuraciones = memo(ConfiguracionPage);
export const ConfiguracionImpresionesPage = memo(ConfiguracionImpresiones);
export const ConfiguracionToken = memo(ConfiguracionTokenPage);
export const Congelamiento = memo(CongelamientoPage);
export const ControlCalidadControles = memo(ControlCalidadControlesPage);
export const ControlCalidadShiftAnalysis = memo(ControlCalidadShiftAnalysisPage);
export const ControlCalidadTrending = memo(ControlCalidadTrendingPage);
export const ControlCalidadWestgard = memo(ControlCalidadWestgardPage);
export const CrearReservacion = memo(CrearReservacionPage);
export const Dashboard = memo(HomePage);
export const DescarteBolsas = memo(DescarteBolsasPage);
export const DevolucionComponentes = memo(DevolucionComponentesPage);
export const EgresoExternos = memo(EgresosExternosPage);
export const EgresosExternosPuestoSangrado = memo(EgresosExternosPuestoSangradoPage);
export const Empresa = memo(EmpresaPage);
export const Existencias = memo(ExistenciasPage);
export const FormIngreso = memo(IngresoForm);
export const Fragmentaciones = memo(FragmentacionesPage);
export const FragmentacionesPediatricas = memo(FragmentacionPediatricaPage);
export const GestionFragmentaciones = memo(GestionFragmentacionesPage);
export const HistoriaClinica = memo(HistoriaClinicaPage);
export const ImpresionesMultiples = memo(ImpresionMultiplePage);
export const Ingreso = memo(IngresoPageBase);
export const IngresoExternos = memo(IngresosExternosPage);
export const IngresosExternoDashboard = memo(IngresosExternoDashboardPage);
export const Irradiacion = memo(IrradiacionPage);
export const LaboratorioPage = memo(Laboratorio);
export const Notificaciones = memo(NotificacionesPage);
export const OrdenesPage = memo(Orden);
export const Perfiles = memo(PerfilesPage);
export const PerfilUsuario = memo(PerfilUsuarioPage);
export const PoolDeComponentes = memo(PoolDeComponentesPage);
export const RechazoIngresos = memo(RechazoIngresosPage);
export const Reportes = memo(ReportesPage);
export const Reservaciones = memo(ReservacionesPage);
export const SangreReconstituida = memo(SangreReconstituidaPage);
export const SolicitudDashboard = memo(SolicitudDashboardPage);
export const TipoMovimiento = memo(TipoMovimientoPage);
export const Transacciones = memo(TransaccionesPage);
export const TrazabilidadBolsas = memo(TrazabilidadBolsasPage);
export const UsuarioConfiguracion = memo(UsuarioConfiguracionPage);

export const modulesForRoute = (path: string): StoreModule[] => {
    const modules = new Set<StoreModule>(['dashboard']);

    if (
        /^(administracion|inventarios|controldecalidad)\//.test(path) ||
        ['controles', 'westgard', 'trending', 'shiftanalysis'].includes(path)
    ) {
        modules.add('administracion');
        modules.add('laboratorio');
        modules.add('ubicacion');
    }
    if (path.startsWith('bancodesangre/') || path === 'inicio/ingresosExternos') {
        modules.add('bancoDeSangre');
        modules.add('administracion');
        modules.add('laboratorio');
        modules.add('ubicacion');
        modules.add('searchPaciente');
    }
    if (path === 'inicio/dashboard') {
        modules.add('administracion');
        modules.add('bancoDeSangre');
        modules.add('laboratorio');
    }
    if (/^inicio\/(ingresos|agregarIngreso|editarIngreso|solicitud)(?:\/|$)/.test(path)) {
        modules.add('administracion');
        modules.add('laboratorio');
        modules.add('ubicacion');
        modules.add('searchPaciente');
    }
    if (/^inicio\/(ingresos|agregarIngreso|editarIngreso|historiaClinica)(?:\/|$)/.test(path)) {
        modules.add('historiaClinica');
        modules.add('firmas');
    }
    if (path === 'inicio/historiaClinica') modules.add('ubicacion');
    if (path === 'laboratorio') {
        modules.add('administracion');
        modules.add('laboratorio');
        modules.add('ubicacion');
    }
    if (path.startsWith('seguridad/')) {
        modules.add('seguridad');
        modules.add('administracion');
    }
    if (path.startsWith('consultaexterna/')) {
        modules.add('consultaExterna');
        modules.add('administracion');
    }
    if (path === 'seguridad/tokenconfig') modules.add('configuracionToken');

    return [...modules];
};

const createTabRoute = (
    label: string,
    path: string,
    component?: React.MemoExoticComponent<() => JSX.Element> | FC,
    children?: _TabRoute[],
): _TabRoute => ({
    label,
    path,
    component: component
        ? lazy(async () => {
              await ensureModules(modulesForRoute(path));
              return { default: () => createElement(component) };
          })
        : undefined,
    children,
});

export const TabRoutes: Record<string, _TabRoute> = {
    inicio: createTabRoute('Inicio', 'inicio', undefined, [
        createTabRoute('Dashboard', 'inicio/dashboard', Dashboard),
        createTabRoute('Ingresos', 'inicio/ingresos', Ingreso),
        createTabRoute('Ingresos Externos', 'inicio/ingresosExternos', IngresosExternosPage),
        createTabRoute('Solicitud', 'inicio/solicitud', SolicitudDashboard),
    ]),
    'inicio/agregarIngreso': createTabRoute('A', 'inicio/agregarIngreso', FormIngreso),
    'inicio/editarIngreso': createTabRoute('Editar ingreso', 'inicio/editarIngreso', FormIngreso),
    'inicio/canva': createTabRoute('A', 'inicio/canva', Canva),
    'administracion/empresa': createTabRoute('Empresa', 'administracion/empresa', Empresa),
    'administracion/catalogos/almacen': createTabRoute(
        'Almacén',
        'administracion/catalogos/almacen',
        CatalogoPages.Almacen,
    ),
    'administracion/configuracion': createTabRoute(
        'Configuración',
        'administracion/configuracion',
        Configuraciones,
    ),
    'administracion/catalogos/analitos': createTabRoute(
        'Analitos',
        'administracion/catalogos/analitos',
        CatalogoPages.Analito,
    ),
    'administracion/catalogos/anticoagulante': createTabRoute(
        'Anticoagulante',
        'administracion/catalogos/anticoagulante',
        CatalogoPages.Anticoagulante,
    ),
    'administracion/catalogos/conexionunidadmedica': createTabRoute(
        'Conexión de Unidad Médica',
        'administracion/catalogos/conexionunidadmedica',
        CatalogoPages.ConexionUnidadMedica,
    ),
    'administracion/catalogos/componente': createTabRoute(
        'Componente',
        'administracion/catalogos/componente',
        CatalogoPages.Componente,
    ),
    'administracion/catalogos/conector': createTabRoute(
        'Conector',
        'administracion/catalogos/conector',
        CatalogoPages.Conector,
    ),
    'administracion/catalogos/controlmascara': createTabRoute(
        'Control Mascara',
        'administracion/catalogos/controlmascara',
        CatalogoPages.ControlMascara,
    ),
    'administracion/catalogos/convenio': createTabRoute(
        'Convenio',
        'administracion/catalogos/convenio',
        CatalogoPages.Convenio,
    ),
    'administracion/catalogos/delegaciones': createTabRoute(
        'Delegaciones',
        'administracion/catalogos/delegaciones',
        CatalogoPages.Delegaciones,
    ),
    'administracion/catalogos/dedo': createTabRoute(
        'Dedo',
        'administracion/catalogos/dedo',
        CatalogoPages.Dedo,
    ),
    'administracion/catalogos/devoluciones': createTabRoute(
        'Devoluciones',
        'administracion/catalogos/devoluciones',
        CatalogoPages.Devoluciones,
    ),
    'administracion/catalogos/documentos': createTabRoute(
        'Documentos',
        'administracion/catalogos/documentos',
        CatalogoPages.Documentos,
    ),
    'administracion/catalogos/donador': createTabRoute(
        'Donadores',
        'administracion/catalogos/donador',
        CatalogoPages.Donador,
    ),
    'administracion/catalogos/encuesta': createTabRoute(
        'Encuesta',
        'administracion/catalogos/encuesta',
        CatalogoPages.Encuesta,
    ),
    'administracion/catalogos/encuestaseccioncatalogo': createTabRoute(
        'Encuesta Sección',
        'administracion/catalogos/encuestaseccioncatalogo',
        CatalogoPages.EncuestaSeccion,
    ),
    'administracion/catalogos/envioorden': createTabRoute(
        'EnvioOrdenes',
        'administracion/catalogos/envioorden',
        CatalogoPages.EnvioOrdenes,
    ),
    'administracion/catalogos/envioresultados': createTabRoute(
        'EnvioResultados',
        'administracion/catalogos/envioresultados',
        CatalogoPages.EnvioResultados,
    ),
    'administracion/catalogos/equipolisanalito': createTabRoute(
        'Equipo LIS Analito',
        'administracion/catalogos/equipolisanalito',
        CatalogoPages.EquipoParametro,
    ),
    'administracion/catalogos/escolaridades': createTabRoute(
        'Escolaridades',
        'administracion/catalogos/escolaridades',
        CatalogoPages.Escolaridades,
    ),
    'administracion/catalogos/especialidades': createTabRoute(
        'Especialidades',
        'administracion/catalogos/especialidades',
        CatalogoPages.Especialidades,
    ),
    'administracion/catalogos/estado': createTabRoute(
        'Estados',
        'administracion/catalogos/estado',
        CatalogoPages.Estados,
    ),
    'administracion/catalogos/estadoscivil': createTabRoute(
        'Estado Civil',
        'administracion/catalogos/estadoscivil',
        CatalogoPages.EstadoCivil,
    ),
    'administracion/catalogos/estudios': createTabRoute(
        'Estudio',
        'administracion/catalogos/estudios',
        CatalogoPages.Estudio,
    ),
    'administracion/catalogos/exploracion': createTabRoute(
        'Exploración',
        'administracion/catalogos/exploracion',
        CatalogoPages.Exploración,
    ),
    'administracion/catalogos/gruporesultadoreferencias': createTabRoute(
        'Grupo Resultado Referencia',
        'administracion/catalogos/gruporesultadoreferencias',
        CatalogoPages.GrupoResultadoReferencia,
    ),
    'administracion/catalogos/gruporh': createTabRoute(
        'Grupo RH',
        'administracion/catalogos/gruporh',
        CatalogoPages.GrupoRH,
    ),
    'administracion/catalogos/gruposanguineo': createTabRoute(
        'Grupo Sanguíneo',
        'administracion/catalogos/gruposanguineo',
        CatalogoPages.GrupoSanguineo,
    ),
    'administracion/catalogos/indicacion': createTabRoute(
        'Indicación',
        'administracion/catalogos/indicacion',
        CatalogoPages.Indicacion,
    ),
    'administracion/catalogos/irradiaciones': createTabRoute(
        'Irradiaciones',
        'administracion/catalogos/irradiaciones',
        CatalogoPages.Irradiaciones,
    ),
    'administracion/catalogos/interpretaciontabla': createTabRoute(
        'Interpretaciones Tabla',
        'administracion/catalogos/interpretaciontabla',
        CatalogoPages.InterpretacionesTabla,
    ),
    'administracion/catalogos/interpretacionrango': createTabRoute(
        'Interpretaciones Rango',
        'administracion/catalogos/interpretacionrango',
        CatalogoPages.InterpretacionesRango,
    ),
    'administracion/catalogos/interpretaciontexto': createTabRoute(
        'Interpretaciones Texto',
        'administracion/catalogos/interpretaciontexto',
        CatalogoPages.InterpretacionesTexto,
    ),
    'administracion/catalogos/localidades': createTabRoute(
        'Localidades',
        'administracion/catalogos/localidades',
        CatalogoPages.Localidades,
    ),
    'administracion/catalogos/lugaratencion': createTabRoute(
        'Lugares de atención',
        'administracion/catalogos/lugaratencion',
        CatalogoPages.LugarAtencion,
    ),
    'administracion/catalogos/mascaras': createTabRoute(
        'Máscaras',
        'administracion/catalogos/mascaras',
        CatalogoPages.Mascara,
    ),
    'administracion/catalogos/medico': createTabRoute(
        'Médico',
        'administracion/catalogos/medico',
        CatalogoPages.Medico,
    ),
    'administracion/catalogos/medida': createTabRoute(
        'Medida',
        'administracion/catalogos/medida',
        CatalogoPages.Medida,
    ),
    'administracion/catalogos/motivorechazo': createTabRoute(
        'Motivo Rechazos',
        'administracion/catalogos/motivorechazo',
        CatalogoPages.MotivoRechazo,
    ),
    'administracion/catalogos/motivosalidas': createTabRoute(
        'Motivo Salidas',
        'administracion/catalogos/motivosalidas',
        CatalogoPages.MotivoSalida,
    ),
    'administracion/catalogos/municipios': createTabRoute(
        'Municipios',
        'administracion/catalogos/municipios',
        CatalogoPages.Municipio,
    ),
    'administracion/catalogos/ocupaciones': createTabRoute(
        'Ocupaciones',
        'administracion/catalogos/ocupaciones',
        CatalogoPages.Ocupaciones,
    ),
    'administracion/catalogos/pais': createTabRoute(
        'Pais',
        'administracion/catalogos/pais',
        CatalogoPages.Pais,
    ),
    'administracion/catalogos/paciente': createTabRoute(
        'Pacientes',
        'administracion/catalogos/paciente',
        CatalogoPages.Paciente,
    ),
    'administracion/catalogos/parentesco': createTabRoute(
        'Parentesco',
        'administracion/catalogos/parentesco',
        CatalogoPages.Parentesco,
    ),
    'administracion/catalogos/procedencia': createTabRoute(
        'Procedencia',
        'administracion/catalogos/procedencia',
        CatalogoPages.Procedencia,
    ),
    'administracion/catalogos/puesto': createTabRoute(
        'Puesto',
        'administracion/catalogos/puesto',
        CatalogoPages.Puesto,
    ),
    'administracion/catalogos/religiones': createTabRoute(
        'Religiones',
        'administracion/catalogos/religiones',
        CatalogoPages.Religiones,
    ),
    'administracion/catalogos/tipodonaciones': createTabRoute(
        'Tipo Donaciones',
        'administracion/catalogos/tipodonaciones',
        CatalogoPages.TipoDonaciones,
    ),
    'administracion/catalogos/tipoextracciones': createTabRoute(
        'Tipo Extracciones',
        'administracion/catalogos/tipoextracciones',
        CatalogoPages.TipoExtracciones,
    ),
    'administracion/catalogos/tipotransporte': createTabRoute(
        'Tipo Transporte',
        'administracion/catalogos/tipotransporte',
        CatalogoPages.TipoTransportes,
    ),
    'administracion/catalogos/tipousoterapeutico': createTabRoute(
        'Tipo Usos Terapeuticos',
        'administracion/catalogos/tipousoterapeutico',
        CatalogoPages.TipoUsoTerapeuticos,
    ),
    'administracion/catalogos/turno': createTabRoute(
        'Turno',
        'administracion/catalogos/turno',
        CatalogoPages.Turno,
    ),
    'administracion/catalogos/diagnostico': createTabRoute(
        'Diagnostico',
        'administracion/catalogos/diagnostico',
        CatalogoPages.Diagnostico,
    ),
    'administracion/catalogos/seccion': createTabRoute(
        'Sección',
        'administracion/catalogos/seccion',
        CatalogoPages.Seccion,
    ),
    'administracion/catalogos/sexo': createTabRoute(
        'Sexo',
        'administracion/catalogos/sexo',
        CatalogoPages.Sexo,
    ),
    'administracion/catalogos/unidadmedica': createTabRoute(
        'UnidadMedica',
        'administracion/catalogos/unidadmedica',
        CatalogoPages.UnidadMedica,
    ),
    'administracion/catalogos/unidadmedida': createTabRoute(
        'Unidad medida',
        'administracion/catalogos/unidadmedida',
        CatalogoPages.UnidadMedida,
    ),
    'administracion/catalogos/vacacionesusuariointerno': createTabRoute(
        'Vacaciones Usuario Interno',
        'administracion/catalogos/vacacionesusuariointerno',
        CatalogoPages.VacacionesUsuarioInterno,
    ),
    'bancodesangre/citas': createTabRoute('Citas', 'bancodesangre/citas', Citas),
    'bancodesangre/LIS/fallaequipoLis': createTabRoute(
        'Fallas de equipo LIS',
        'bancodesangre/LIS/fallaequipoLis',
        CatalogoPages.FallaEquipoLIS,
    ),
    'bancodesangre/LIS/equipoLis': createTabRoute(
        'Equipo LIS',
        'bancodesangre/LIS/equipolis',
        CatalogoPages.Equipo,
    ),
    'bancodesangre/fragmentacion/fragmentacionesPediatricas': createTabRoute(
        'Fragmentaciones Pediátricas',
        'bancodesangre/fragmentacion/fragmentacionesPediatricas',
        FragmentacionesPediatricas,
    ),
    'bancodesangre/criopreservacion/tanque': createTabRoute(
        'Tanques',
        'bancodesangre/criopreservacion/tanque',
        CatalogoPages.Tanques,
    ),
    'bancodesangre/criopreservacion/tanquescajones': createTabRoute(
        'Cajones',
        'bancodesangre/criopreservacion/tanquescajones',
        CatalogoPages.Cajones,
    ),
    'bancodesangre/criopreservacion/posiciones': createTabRoute(
        'Posiciones',
        'bancodesangre/criopreservacion/posiciones',
        CatalogoPages.Posiciones,
    ),
    'bancodesangre/criopreservacion/racks': createTabRoute(
        'Racks',
        'bancodesangre/criopreservacion/racks',
        CatalogoPages.Racks,
    ),
    'bancodesangre/calendario': createTabRoute(
        'Calendario',
        'bancodesangre/calendario',
        Calendario,
    ),
    'bancodesangre/impresionmultiple': createTabRoute(
        'Impresión Multiple',
        'bancodesangre/impresionmultiple',
        ImpresionesMultiples,
    ),
    'bancodesangre/ingresoExternos': createTabRoute(
        'Ingreso Externos',
        'bancodesangre/ingresoExternos',
        IngresoExternos,
    ),
    'bancodesangre/egresosexternos': createTabRoute(
        'Egresos Externos',
        'bancodesangre/egresosexternos',
        EgresoExternos,
    ),
    'bancodesangre/egresosexternospuestosangrado': createTabRoute(
        'Egresos Externos Puesto de Sangrado',
        'bancodesangre/egresosexternospuestosangrado',
        EgresosExternosPuestoSangrado,
    ),
    'bancodesangre/fragmentaciones': createTabRoute(
        'Fragmentaciones',
        'bancodesangre/fragmentaciones',
        Fragmentaciones,
    ),
    'bancodesangre/fragmentacion/gestionfragmentacion': createTabRoute(
        'Gestionar fragmentaciones',
        'bancodesangre/fragmentacion/gestionfragmentacion',
        GestionFragmentaciones,
    ),
    'bancodesangre/congelamiento': createTabRoute(
        'Congelamiento',
        'bancodesangre/congelamiento',
        Congelamiento,
    ),
    'bancodesangre/irradiacion': createTabRoute(
        'Irradiación',
        'bancodesangre/irradiacion',
        Irradiacion,
    ),
    'bancodesangre/sangrereconstituida': createTabRoute(
        'Sangre reconstituida',
        'bancodesangre/sangrereconstituida',
        SangreReconstituida,
    ),
    'bancodesangre/pooldecomponentes': createTabRoute(
        'Pool de Componentes',
        'bancodesangre/pooldecomponentes',
        PoolDeComponentes,
    ),
    'bancodesangre/alicuotas': createTabRoute('Alícuotas', 'bancodesangre/alicuotas', Alicuotas),
    'bancodesangre/almacendebolsas': createTabRoute(
        'Almacén de Bolsas',
        'bancodesangre/almacendebolsas',
        AlmacenBolsas,
    ),
    'bancodesangre/trazabilidadbolsas': createTabRoute(
        'Trazabilidad de Bolsas',
        'bancodesangre/trazabilidadbolsas',
        TrazabilidadBolsas,
    ),
    'bancodesangre/descartedebolsas': createTabRoute(
        'Descarte de Bolsas',
        'bancodesangre/descartedebolsas',
        DescarteBolsas,
    ),
    'bancodesangre/devolucioncomponentes': createTabRoute(
        'Devolución de Componentes',
        'bancodesangre/devolucioncomponentes',
        DevolucionComponentes,
    ),
    'bancodesangre/rechazodeingresos': createTabRoute(
        'Rechazo de Ingresos',
        'bancodesangre/rechazodeingresos',
        RechazoIngresos,
    ),
    'bancodesangre/reservaciones': createTabRoute(
        'Reservaciones',
        'bancodesangre/reservaciones',
        Reservaciones,
    ),
    'bancodesangre/reservaciones/crear': createTabRoute(
        'Crear Reservación',
        'bancodesangre/reservaciones/crear',
        CrearReservacion,
    ),
    'configuracion/impresiones': createTabRoute(
        'Configuración Impresiones',
        'configuracion/impresiones',
        ConfiguracionImpresionesPage,
    ),
    'bancodesangre/orden': createTabRoute('Ordenes', 'bancodesangre/orden', OrdenesPage),
    'controldecalidad/controles': createTabRoute(
        'Controles',
        'controldecalidad/controles',
        ControlCalidadControles,
    ),
    'controldecalidad/westgard': createTabRoute(
        'Westgard',
        'controldecalidad/westgard',
        ControlCalidadWestgard,
    ),
    'controldecalidad/trending': createTabRoute(
        'Trending',
        'controldecalidad/trending',
        ControlCalidadTrending,
    ),
    'controldecalidad/shiftanalysis': createTabRoute(
        'Shift Analysis',
        'controldecalidad/shiftanalysis',
        ControlCalidadShiftAnalysis,
    ),
    'inventarios/articulosinsumos': createTabRoute(
        'Articulos insumos',
        'inventarios/articulosinsumos',
        ArticulosInsumo,
    ),
    'inventarios/almacenes': createTabRoute(
        'Almacenes',
        'inventarios/almacenes',
        CatalogoPages.Almacen,
    ),
    'inventarios/tiposmovimientos': createTabRoute(
        'Tipos movimientos',
        'inventarios/tiposmovimientos',
        TipoMovimiento,
    ),
    'inventarios/transacciones': createTabRoute(
        'Transacciones',
        'inventarios/transacciones',
        Transacciones,
    ),
    'inventarios/existencias': createTabRoute(
        'Existencias',
        'inventarios/existencias',
        Existencias,
    ),
    controles: createTabRoute('Controles', 'controles', ControlCalidadControles),
    westgard: createTabRoute('Westgard', 'westgard', ControlCalidadWestgard),
    trending: createTabRoute('Trending', 'trending', ControlCalidadTrending),
    shiftanalysis: createTabRoute('Shift Analysis', 'shiftanalysis', ControlCalidadShiftAnalysis),
    laboratorio: createTabRoute('Solicitudes', 'laboratorio', LaboratorioPage),
    'seguridad/bitacora': createTabRoute('Bitacora', 'seguridad/bitacora', Bitacora),
    'seguridad/perfil': createTabRoute('Perfiles', 'seguridad/perfil', Perfiles),
    'seguridad/usuarioauth': createTabRoute(
        'Perfil de Usuarios',
        'seguridad/usuarioauth',
        UsuarioConfiguracion,
    ),
    'seguridad/usuarioconfig': createTabRoute('Permisos', 'seguridad/usuarioconfig', PermisosPage),
    'seguridad/permisosperfil': createTabRoute(
        'Permisos',
        'seguridad/permisosperfil',
        PerfilUsuario,
    ),
    'seguridad/cuentaacceso': createTabRoute(
        'Cuenta Acceso',
        'seguridad/cuentaacceso',
        CuentaAccesoPage,
    ),
    'seguridad/tokenconfig': createTabRoute(
        'Configuracion Token',
        'seguridad/tokenconfig',
        ConfiguracionToken,
    ),
    'seguridad/notificacionesprogramadas': createTabRoute(
        'Notificaciones',
        'seguridad/notificacionesprogramadas',
        Notificaciones,
    ),
    // ! Actualizar el path de historia clínica una vez se defina el módulo
    'inicio/historiaClinica': createTabRoute(
        'Historia clínica',
        'inicio/historiaClinica',
        HistoriaClinica,
    ),
    'inicio/reportes': createTabRoute('Reportes', 'inicio/reportes', Reportes),
    icons: createTabRoute('Icons', 'icons', ShowIconsPage),
    'consultaexterna/consultaexternapaciente': createTabRoute(
        'Pacientes (CE XD)',
        'consultaexterna/consultaexternapaciente',
        ConsultaExternaPage.ConsultaExternaPacientePage,
    ),
    'consultaexterna/consultaexternadonador': createTabRoute(
        'Donadores externos',
        'consultaexterna/consultaexternadonador',
        ConsultaExternaPage.ConsultaExternaDonadorPage,
    ),
    'consultaexterna/consultaexternabolsas': createTabRoute(
        'Bolsas externas',
        'consultaexterna/consultaexternabolsas',
        ConsultaExternaPage.ConsultaExternaBolsaPage,
    ),
    'consultaexterna/consultaexternaingreso': createTabRoute(
        'Ingresos externos',
        'consultaexterna/consultaexternaingreso',
        ConsultaExternaPage.ConsultaExternaIngresoPage,
    ),
};
