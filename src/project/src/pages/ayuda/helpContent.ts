export type HelpTopic = {
    path: string;
    title: string;
    category: string;
    description: string;
    features: string[];
};

export const HELP_TOPICS: HelpTopic[] = [
    {
        path: 'inicio',
        title: 'Inicio',
        category: 'Dashboard',
        description:
            'Concentra el seguimiento operativo de ingresos, solicitudes e ingresos externos para trabajar desde una sola pantalla.',
        features: [
            'Filtra información por fechas, estatus, grupo sanguíneo y búsqueda general.',
            'Muestra acciónes disponibles según el estado del registro.',
            'Distingue estados con colores para identificar rápidamente procesos pendientes, aceptados o rechazados.',
        ],
    },
    {
        path: 'inicio/ingresos',
        title: 'Ingresos',
        category: 'Dashboard',
        description:
            'Permite consultar, crear y dar seguimiento a los ingresos de donadores y pacientes.',
        features: [
            'Edita datos del ingreso e historia clínica cuando el proceso lo permite.',
            'Genera bolsas, consulta órdenes de laboratorio y revisa el ultimo estatus de la bolsa.',
            'Permite cancelar ingresos registrando el motivo correspondiente.',
        ],
    },
    {
        path: 'inicio/solicitud',
        title: 'Solicitudes de transfusión',
        category: 'Dashboard',
        description:
            'Lista las solicitudes de transfusión y sus componentes para dar seguimiento hasta la transfusión.',
        features: [
            'Permite agregar solicitudes con paciente, médico, servicio, diagnóstico y componentes requeridos.',
            'Muestra componentes solicitados y estatus en palabras.',
            'Incluye acciónes para visualizar, cancelar, consultar órdenes y transfundir cuando aplica.',
        ],
    },
    {
        path: 'inicio/ingresosExternos',
        title: 'Ingresos externos',
        category: 'Dashboard',
        description:
            'Consulta los ingresos externos registrados y su información principal desde el dashboard.',
        features: [
            'Filtra registros y consulta la información de transferencia.',
            'Permite abrir el detalle operativo del ingreso externo.',
            'Ayuda a distinguir ingresos generados fuera del flujo normal de donación.',
        ],
    },
    {
        path: 'inicio/agregarIngreso',
        title: 'Formulario de ingreso',
        category: 'Dashboard',
        description:
            'Captura o edita la información general de un ingreso, incluyendo donador, paciente y datos de identificación.',
        features: [
            'Calcula edad y CURP cuando cuenta con los datos necesarios.',
            'Permite registrar grupo sanguíneo y RH del donador.',
            'Integra validaciones de NSS y agregado médico para mantener datos consistentes.',
        ],
    },
    {
        path: 'inicio/historiaClinica',
        title: 'Historia clínica',
        category: 'Banco de Sangre',
        description:
            'Registra la evaluación clínica del predonador y determina si el ingreso continua o se rechaza.',
        features: [
            'Captura mediciones, exploración fisica y respuestas NOM-253.',
            'Permite registrar rechazo, tipo, días, complemento y comentarios.',
            'Al rechazar, el ingreso queda marcado con estatus de rechazo.',
        ],
    },
    {
        path: 'bancodesangre/citas',
        title: 'Citas',
        category: 'Banco de Sangre',
        description:
            'Administra la agenda de citas, disponibilidad, asistencia y cancelación de donadores o pacientes.',
        features: [
            'Muestra calendario, horas disponibles y reglas de días laborales o festivos.',
            'Permite agregar donador o paciente desde el formulario sin salir de la cita.',
            'Incluye acciónes para cancelar, asistir y editar cuando el estatus lo permite.',
        ],
    },
    {
        path: 'bancodesangre/calendario',
        title: 'Calendario',
        category: 'Banco de Sangre',
        description: 'Configura y visualiza la disponibilidad del calendario para programar citas.',
        features: [
            'Define días laborales, no laborales, festivos y días de descanso.',
            'Administra limites por dia, bloques de citas, minutos entre citas y horarios disponibles.',
            'Sirve como base para validar disponibilidad al agendar citas.',
        ],
    },
    {
        path: 'bancodesangre/ingresosexternos',
        title: 'Ingresos Externos',
        category: 'Banco de Sangre',
        description:
            'Registra ingresos externos con su transferencia y componentes asociados a la bolsa recibida.',
        features: [
            'Permite visualizar, agregar y editar ingresos externos.',
            'Registra datos de envio, recepcion, unidad y comentarios.',
            'Genera órdenes de laboratorio automáticas según configuración cuando corresponde.',
        ],
    },
    {
        path: 'bancodesangre/egresosexternos',
        title: 'Egresos Externos',
        category: 'Banco de Sangre',
        description:
            'Registra la salida externa de bolsas o fragmentaciónes hacia otra unidad o destino.',
        features: [
            'Permite agregar bolsas disponibles al egreso.',
            'Actualiza disponibilidad para evitar que una unidad ya egresada vuelva a utilizarse.',
            'Muestra detalle de transferencia y unidades suministradas.',
        ],
    },
    {
        path: 'bancodesangre/egresosexternospuestosangrado',
        title: 'Egresos Externos Puesto de Sangrado',
        category: 'Banco de Sangre',
        description:
            'Registra egresos externos de unidades de sangre total disponibles para puesto de sangrado.',
        features: [
            'Permite seleccionar unidades de sangre total disponibles.',
            'Registra destino, tipo de envío, transporte y motivo del egreso.',
            'Muestra detalle de transferencia y unidades egresadas.',
        ],
    },
    {
        path: 'bancodesangre/fragmentaciónes',
        title: 'Fragmentaciones',
        category: 'Banco de Sangre',
        description: 'Gestiona el fracciónamiento de bolsas en componentes de banco de sangre.',
        features: [
            'Permite crear fragmentaciónes multiples seleccionando bolsas y componentes.',
            'Consulta fragmentaciónes realizadas con datos de bolsa, componente, volumen y caducidad.',
            'Actualiza el estado de las unidades procesadas.',
        ],
    },
    {
        path: 'bancodesangre/pooldecomponentes',
        title: 'Pool de Componentes',
        category: 'Banco de Sangre',
        description: 'Agrupa componentes compatibles para generar pooles y darles seguimiento.',
        features: [
            'Permite visualizar, agregar y editar pooles.',
            'Agrega bolsas o fragmentaciónes al pool.',
            'Calcula información de volumen, componente, grupo, RH y fechas.',
        ],
    },
    {
        path: 'bancodesangre/trazabilidadbolsas',
        title: 'Trazabilidad de Bolsas',
        category: 'Banco de Sangre',
        description:
            'Consulta el historial de una bolsa o fragmentación desde su generación hasta sus movimientos posteriores.',
        features: [
            'Muestra resumen de bolsa, donador, paciente, ABO, estatus y fechas relevantes.',
            'Lista eventos relacionados como generación, fragmentación, descarte, egreso o transfusión.',
            'Ayuda a identificar la disponibilidad y el ultimo movimiento de la unidad.',
        ],
    },
    {
        path: 'bancodesangre/descartedebolsas',
        title: 'Descarte de Bolsas',
        category: 'Banco de Sangre',
        description:
            'Registra descartes de una o varias bolsas o fragmentaciónes con motivo y observaciones.',
        features: [
            'Permite visualizar descartes existentes.',
            'Registra responsable, incinera, observaciones y detalle de bolsas descartadas.',
            'Las bolsas descartadas se distinguen en rojo en los listados relacionados.',
        ],
    },
    {
        path: 'bancodesangre/devolucioncomponentes',
        title: 'Devolución de Componentes',
        category: 'Banco de Sangre',
        description:
            'Registra la devolución de componentes que fueron egresados o transfundidos, asociando la unidad, usuario que recibe, motivo de devolución y observaciones.',
        features: [
            'Consulta devoluciones registradas mediante búsqueda y paginación.',
            'Permite agregar componentes mediante búsqueda de bolsa y solo muestra unidades egresadas o transfundidas.',
            'Registra el motivo de devolución por componente y permite imprimir o visualizar el comprobante.',
        ],
    },
    {
        path: 'bancodesangre/rechazodeingresos',
        title: 'Rechazo de Ingresos',
        category: 'Banco de Sangre',
        description: 'Registra el rechazo de uno o varios ingresos con su motivo y complemento.',
        features: [
            'Permite visualizar rechazos existentes.',
            'Asocia ingresos rechazados a un motivo documentado.',
            'Los ingresos rechazados se visualizan en rojo en el dashboard.',
        ],
    },
    {
        path: 'bancodesangre/orden',
        title: 'Órdenes',
        category: 'Banco de Sangre',
        description: 'Acceso a órdenes relacionadas con procesos de banco de sangre.',
        features: [
            'Consulta órdenes generadas automáticamente por ingresos o solicitudes.',
            'Permite revisar estudios asociados al paciente o donador.',
            'Facilita el seguimiento hacia el modulo de laboratorio.',
        ],
    },
    {
        path: 'laboratorio',
        title: 'Laboratorio',
        category: 'Laboratorio',
        description: 'Gestiona órdenes, estudios y resultados de laboratorio.',
        features: [
            'Filtra órdenes por paciente, ingreso, estudio, fechas y tipo de orden.',
            'Captura y valida resultados de analitos.',
            'Muestra simbología para resultados dentro o fuera de rango.',
        ],
    },
    {
        path: 'controldecalidad/controles',
        title: 'Controles',
        category: 'Control de Calidad',
        description: 'Administra controles, pruebas y resultados para control de calidad.',
        features: [
            'Permite crear, editar y eliminar controles.',
            'Gestiona pruebas dentro de cada control con código, descripción, media y desviación estándar.',
            'Registra resultados que alimentan las gráficas de análisis.',
        ],
    },
    {
        path: 'controldecalidad/westgard',
        title: 'Westgard',
        category: 'Control de Calidad',
        description:
            'Analiza resultados de control aplicando reglas Westgard sobre desviaciones estandar.',
        features: [
            'Filtra por control, lote, código de prueba y rango de fechas.',
            'Marca advertencias y rechazos en la grafica según reglas configuradas.',
            'Muestra lineas de media, +/-1, +/-2 y +/-3 desviaciones.',
        ],
    },
    {
        path: 'controldecalidad/trending',
        title: 'Trending',
        category: 'Control de Calidad',
        description: 'Visualiza tendencias de resultados de control sin aplicar alertas Westgard.',
        features: [
            'Filtra por control, lote, código de prueba y fechas.',
            'Muestra la tendencia y puntos de referencia de la serie.',
            'Ayuda a identificar variaciones graduales en resultados.',
        ],
    },
    {
        path: 'controldecalidad/shiftanalysis',
        title: 'Shift Analysis',
        category: 'Control de Calidad',
        description: 'Permite revisar cambios o desplazamientos en el comportamiento del control.',
        features: [
            'Filtra por control, lote, código de prueba y rango de fechas.',
            'Analiza desplazamientos en la secuencia de resultados.',
            'Sirve como apoyo para detectar cambios sistemáticos.',
        ],
    },
    {
        path: 'inventarios/artículosinsumos',
        title: 'Articulos Insumos',
        category: 'Inventarios',
        description: 'Catalogo para administrar artículos e insumos del inventario.',
        features: [
            'Permite crear, editar y eliminar artículos.',
            'Define claves, descripción, existencia mínima y datos operativos.',
            'Se usa en transacciónes y existencias.',
        ],
    },
    {
        path: 'inventarios/almacénes',
        title: 'Almacenes',
        category: 'Inventarios',
        description: 'Catalogo para administrar almacénes disponibles.',
        features: [
            'Permite crear, editar y eliminar almacénes.',
            'Solo los almacénes activos se usan en transacciónes.',
            'Sirve para separar existencias por ubicacion.',
        ],
    },
    {
        path: 'inventarios/tiposmovimientos',
        title: 'Tipos de Movimientos',
        category: 'Inventarios',
        description: 'Catalogo de tipos de movimientos para entradas y salidas de inventario.',
        features: [
            'Permite crear, editar y eliminar tipos de movimiento.',
            'Define si el movimiento afecta existencias como entrada o salida.',
            'Solo los activos se muestran en transacciónes.',
        ],
    },
    {
        path: 'inventarios/transacciónes',
        title: 'Transacciónes',
        category: 'Inventarios',
        description:
            'Registra movimientos de inventario con sus detalles por articulo, almacén y lote.',
        features: [
            'Permite agregar transacciónes y consultar histórico por fechas.',
            'Valida existencias suficientes para salidas.',
            'Permite visualizar el detalle completo de cada transacción.',
        ],
    },
    {
        path: 'inventarios/existencias',
        title: 'Existencias',
        category: 'Inventarios',
        description:
            'Muestra cantidades disponibles por articulo, lote y almacén calculadas desde transacciónes.',
        features: [
            'Distingue lotes caducos y existencias bajo mínimo con colores.',
            'Permite filtrar por búsqueda, almacén y mostrar lotes en cero.',
            'Permite dar de baja por merma el material caduco.',
        ],
    },
    {
        path: 'administracion/empresa',
        title: 'Empresa',
        category: 'Administracion',
        description: 'Edita los datos generales de la empresa o clínica.',
        features: [
            'Actualiza razón social, nombre, dirección, imagen y datos relacionados.',
            'Usa selectores dependientes para país, estado y municipio.',
            'La información se refleja en login y menú principal.',
        ],
    },
    {
        path: 'administracion/configuración',
        title: 'Configuraciones',
        category: 'Administracion',
        description: 'Administra valores de configuración del sistema.',
        features: [
            'Muestra configuraciónes con paginación.',
            'Permite editar solamente el campo valor.',
            'Las configuraciónes controlan comportamientos automaticos del sistema.',
        ],
    },
    {
        path: 'administracion/catálogos/máscaras',
        title: 'Máscaras',
        category: 'Catalogos',
        description: 'Catalogo para definir máscaras de folios y sus detalles.',
        features: [
            'Permite crear, editar, eliminar y visualizar máscaras.',
            'Administra detalles para construir folios automaticos.',
            'Se usa para generar folios de bolsa, ingreso, orden y otros procesos.',
        ],
    },
    {
        path: 'administracion/catálogos/paciente',
        title: 'Pacientes',
        category: 'Catalogos',
        description: 'Catalogo para administrar pacientes del sistema.',
        features: [
            'Permite crear, editar, cancelar o visualizar pacientes según permisos.',
            'Valida NSS, agregado médico y datos de identificación.',
            'Los pacientes se usan en solicitudes, ingresos y transfusiónes.',
        ],
    },
    {
        path: 'administracion/catálogos/donador',
        title: 'Donadores',
        category: 'Catalogos',
        description: 'Catalogo para administrar donadores.',
        features: [
            'Permite crear, editar y consultar donadores.',
            'Valida identificación, NSS, agregado médico y datos de residencia.',
            'Los donadores se usan en ingresos, citas e historia clínica.',
        ],
    },
    {
        path: 'seguridad/bitácora',
        title: 'Bitácora',
        category: 'Seguridad',
        description: 'Consulta eventos y movimientos registrados por el sistema.',
        features: [
            'Permite revisar acciónes realizadas por usuarios.',
            'Ayuda a auditar cambios y eventos relevantes.',
            'Filtra información según las preferencias de la vista.',
        ],
    },
    {
        path: 'seguridad/usuarioauth',
        title: 'Usuarios',
        category: 'Seguridad',
        description: 'Administra usuarios, credenciales y accesos.',
        features: [
            'Permite configurar cuentas de acceso.',
            'Relaciona usuarios con permisos y perfiles.',
            'Apoya el control de seguridad del sistema.',
        ],
    },
    {
        path: 'seguridad/usuarioconfig',
        title: 'Permisos',
        category: 'Seguridad',
        description: 'Configura permisos de usuario o perfil sobre funcionalidades del sistema.',
        features: [
            'Permite ajustar accesos por perfil.',
            'Controla vistas y acciónes disponibles.',
            'Se usa para limitar funcionalidades según responsabilidad.',
        ],
    },
];

export const getFallbackHelpTopic = (path: string, label: string): HelpTopic => ({
    path,
    title: label || 'Ayuda del sistema',
    category: 'Sistema',
    description:
        'Esta vista forma parte del flujo operativo del sistema. Use las acciónes disponibles según sus permisos para consultar, registrar o actualizar información.',
    features: [
        'Use la búsqueda y filtros para ubicar registros.',
        'Revise las acciónes de cada renglón para visualizar, editar o continuar el flujo.',
        'Si una acción no aparece, puede depender del estatus del registro o de sus permisos.',
    ],
});
