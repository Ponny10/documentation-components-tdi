import lowerFirst from 'src/utils/lowerFirst';
import type { _IngresoDashboard } from 'models/dashboard/ingreso';
import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import { estatusIngreso } from 'src/utils/constants';
import ActionsDropdown, { type ActionItem } from 'components/ActionsDropdown';
import { Svg } from 'components/Svg';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { EstatusIngreso } from 'src/shared/bancoDeSangre/EstatusIngreso';
import { getContrastTextColor, normalizeHex } from 'utils/stateless/hexColor';

type _IngresoColumnsProps = {
    orderColumns: _OrderColumns[];
    onEdit: (row: _IngresoDashboard) => void;
    onEditBolsa: (row: _IngresoDashboard) => void;
    onOpenAlmacenBolsa: (row: _IngresoDashboard) => void;
    onGenerateBolsa: (row: _IngresoDashboard) => void;
    onOpenHistoriaClinica: (row: _IngresoDashboard) => void;
    onPrintHistoriaClinica: (row: _IngresoDashboard) => void;
    onViewReportHistoriaClinica: (row: _IngresoDashboard) => void;
    onOpenCuestionarioAutoexclusion: (row: _IngresoDashboard) => void;
    onOpenOrdenesLaboratorio: (row: _IngresoDashboard) => void;
    onOpenOrdenBolsas: (row: _IngresoDashboard) => void;
    onEditFenotiposAnticuerpos: (row: _IngresoDashboard) => void;
    onReprintIngreso: (row: _IngresoDashboard) => void;
    onReprintDonador: (row: _IngresoDashboard) => void;
    onCancel: (row: _IngresoDashboard) => void;
    onCloseDonationEvent: (row: _IngresoDashboard) => void;
};

const normalizeColumnKey = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\(id\)/gi, 'id')
        .replace(/[^a-zA-Z0-9]/g, '')
        .toLowerCase();

const normalizeText = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()
        .trim();

const ingresoColumnAliases: Record<string, string[]> = {
    id: ['ingresoId', 'id', 'IngresoId'],
    clave: ['clave', 'folio', 'Clave', 'Folio'],
    bolsa: ['bolsa', 'unidadBolsa', 'Bolsa', 'UnidadBolsa'],
    externo: ['externo', 'Externo'],
    puestosangrado: ['puestoSangrado', 'PuestoSangrado'],
    donadorid: ['donadorFk', 'donadorId', 'DonadorFk', 'DonadorId'],
    donador: ['donador', 'Donador'],
    pacienteid: ['pacienteFk', 'pacienteId', 'PacienteFk', 'PacienteId'],
    paciente: ['paciente', 'Paciente'],
    parentescoid: ['parentescoFk', 'ParentescoFk'],
    parentesco: ['parentesco', 'Parentesco'],
    motivoderechazoid: ['motivoRechazoFk', 'MotivoRechazoFk'],
    motivoderechazo: ['motivoRechazo', 'MotivoRechazo'],
    complemento: ['complemento', 'Complemento'],
    comentarios: ['comentarios', 'comentario', 'comentariosPredonador', 'Comentarios'],
    diasderechazo: ['diasRechazo', 'DiasRechazo'],
    usuariocreoid: ['usuarioCreoFk', 'UsuarioCreoFk'],
    usuariocreo: ['usuarioCreo', 'UsuarioCreo'],
    fechacreacion: ['fechaCreo', 'FechaCreo'],
    fechacreo: ['fechaCreo', 'FechaCreo'],
    usuariomodificoid: ['usuarioModificoFk', 'UsuarioModificoFk'],
    usuariomodifico: ['usuarioModifico', 'UsuarioModifico'],
    fechamodificacion: ['fechaModifico', 'FechaModifico'],
    fechamodifico: ['fechaModifico', 'FechaModifico'],
    gruposanguineo: ['gpoSang', 'sangre', 'GpoSang', 'Sangre'],
    gposang: ['gpoSang', 'sangre', 'GpoSang', 'Sangre'],
    fraccionado: ['fraccionado', 'fragmentado', 'Fraccionado', 'Fragmentado'],
    estatusbolsa: ['estatusBolsa', 'EstatusBolsa'],
    ultimoestatusbolsa: ['estatusBolsa', 'EstatusBolsa'],
    estatusdelabolsa: ['estatusBolsa', 'EstatusBolsa'],
    tipodonacion: ['tipoDonacion', 'TipoDonacion'],
    tipoextraccion: ['tipoExtraccion', 'TipoExtraccion'],
    estatusdonacion: ['estatusDonacion', 'EstatusDonacion'],
    estatusdonador: ['estatusDonador', 'estatusDonante', 'EstatusDonador', 'EstatusDonante'],
    hto: ['HTO', 'hto'],
    hb: ['HB', 'hb'],
    plt: ['PLT', 'plt'],
    leu: ['LEU', 'leu'],
    linfo: ['LINFO', 'linfo'],
};

// Columnas cuyo fondo se pinta con el color hex que trae otra columna
const ingresoColorAliases: Record<string, string[]> = {
    hto: ['colorHexHTO', 'ColorHexHTO'],
    hb: ['colorHexHB', 'ColorHexHB'],
    plt: ['colorHexPLT', 'ColorHexPLT'],
    leu: ['colorHexLEU', 'ColorHexLEU'],
    linfo: ['colorHexLINFO', 'ColorHexLINFO'],
};

const getRowColor = (row: _IngresoDashboard, columnKey: string): string | null => {
    const keys = ingresoColorAliases[columnKey];
    if (!keys) return null;

    const record = row as unknown as Record<string, unknown>;
    for (const key of keys) {
        if (key in record) {
            const hex = normalizeHex(record[key]);
            if (hex) return hex;
        }
    }
    return null;
};

const resolveRowValue = (row: _IngresoDashboard, nombre?: string | null, field?: string | null) => {
    const keys = [
        ...(ingresoColumnAliases[normalizeColumnKey(nombre)] ?? []),
        ...(ingresoColumnAliases[normalizeColumnKey(field)] ?? []),
        lowerFirst(nombre ?? ''),
        nombre ?? '',
        lowerFirst(field ?? ''),
        field ?? '',
    ].filter(Boolean);

    for (const key of keys) {
        if (key in row) {
            const value = row[key as keyof _IngresoDashboard];

            if (typeof value === 'boolean') {
                return value ? 'Si' : 'No';
            }

            if (value !== undefined && value !== null && value !== '') {
                return value;
            }
        }
    }

    return '';
};

const getIngresoStatusClass = (row: _IngresoDashboard) => {
    if (row.bolsaDescartada) {
        return 'text-red-600';
    }

    const status = `${normalizeText(row.estatusDonacion)} ${normalizeText(row.estatusDonador)}`;

    if (status.includes('DESCART') || status.includes('RECHAZ') || status.includes('CANCEL')) {
        return 'text-red-600';
    }

    if (status.includes('ACEPT')) {
        return 'text-green-600';
    }

    return 'text-base-700';
};

const isOrdenPendiente = (row: _IngresoDashboard) =>
    row.estatusIngresoFk === estatusIngreso.ORDEN_PENDIENTE;

const isIngresoAccepted = (row: _IngresoDashboard) => {
    const status = `${normalizeText(row.estatusDonacion)} ${normalizeText(row.estatusDonador)}`;
    return status.includes('ACEPT');
};

const canGenerateBolsa = (row: _IngresoDashboard) =>
    row.estatusIngresoFk === estatusIngreso.PENDIENTE_GENERAR_BOLSA;

const isHistoriaClinicaAutorizada = (row: _IngresoDashboard) =>
    row.estatusIngresoFk === estatusIngreso.ACEPTADO ||
    row.estatusIngresoFk === estatusIngreso.PENDIENTE_GENERAR_BOLSA;

const renderTipoBadges = (row: _IngresoDashboard) => {
    const donationType = normalizeText(row.tipoDonacion);
    const extractionType = normalizeText(row.tipoExtraccion);

    const showAltruista = donationType.includes('ALTRUI');
    const showAferesis = donationType.includes('AFERESIS') || extractionType.includes('AFERESIS');
    const showAutologo = donationType.includes('AUTOLOGA');
    const showDirigida = donationType.includes('DIRIGIDA');
    const showFamiliar = donationType.includes('FAMILIAR');
    const showUnidadConAutoexclusion = row.unidadConAutoexclusion;

    if (
        !showAltruista &&
        !showAferesis &&
        !showAutologo &&
        !showDirigida &&
        !showFamiliar &&
        !showUnidadConAutoexclusion
    ) {
        return null;
    }

    return (
        <div className="flex flex-wrap items-center gap-1">
            {showAltruista && <EstatusIngreso estatus="Altruista" />}
            {showAferesis && <EstatusIngreso estatus="Aferesis" />}
            {showAutologo && <EstatusIngreso estatus="Autóloga" />}
            {showDirigida && <EstatusIngreso estatus="Dirigida" />}
            {showFamiliar && <EstatusIngreso estatus="Familiar" />}
            {showUnidadConAutoexclusion && <EstatusIngreso estatus="Unidad con autoexclusión" />}
            {row.unidadesLaboratorioProcesadas && <EstatusIngreso estatus="Unidades procesadas" />}
            {!row.unidadesLaboratorioProcesadas && (
                <EstatusIngreso estatus="Unidades no procesadas" />
            )}
        </div>
    );
};

const GRUPO_SANGUINEO_KEYS = ['gposang', 'gruposanguineo'];

const renderRowValue = (
    row: _IngresoDashboard,
    nombre?: string | null,
    field?: string | null,
    onOpenAlmacenBolsa?: (row: _IngresoDashboard) => void,
) => {
    const value = resolveRowValue(row, nombre, field);
    const key = normalizeColumnKey(nombre ?? field);

    if (key === 'bolsa' && row.bolsa?.trim()) {
        return (
            <span
                className={`flex items-center gap-2 rounded-full py-2 px-4 text-left cursor-pointer ${getIngresoStatusClass(row)}`}
                onClick={() => onOpenAlmacenBolsa?.(row)}
                aria-label={`Ver bolsa ${row.bolsa} en almacén`}>
                {String(value)}
                <Svg name="package_search" size={16} />
            </span>
        );
    }

    if (GRUPO_SANGUINEO_KEYS.includes(key)) {
        return (
            <div className="flex h-full min-h-[40px] w-full items-center justify-center">
                <TipoSangre
                    grupoSanguineoFk={row.grupoSanguineoFk ?? undefined}
                    grupoRHFk={row.grupoRhFk ?? undefined}
                    fill
                    fontSize={24}
                />
            </div>
        );
    }

    if (key.includes('tipodonacion')) {
        return <EstatusIngreso estatus={row.tipoDonacion} />;
    }
    if (key.includes('estatusdonador')) {
        return <EstatusIngreso estatus={row.estatusDonador} />;
    }

    if (getRowColor(row, key)) {
        return (
            <div className="flex min-h-[20px] items-center justify-center font-semibold">
                {String(value ?? '')}
            </div>
        );
    }

    return (
        <div className="flex min-h-[20px] flex-col justify-center gap-1">
            <span className={getIngresoStatusClass(row)}>{String(value ?? '')}</span>
            {key === 'clave' && renderTipoBadges(row)}
        </div>
    );
};

export const IngresoColumns = ({
    onEdit,
    onEditBolsa,
    onOpenAlmacenBolsa,
    onGenerateBolsa,
    onOpenHistoriaClinica,
    onOpenCuestionarioAutoexclusion,
    onOpenOrdenesLaboratorio,
    onOpenOrdenBolsas,
    onPrintHistoriaClinica,
    onViewReportHistoriaClinica,
    onEditFenotiposAnticuerpos,
    onReprintIngreso,
    onReprintDonador,
    onCancel,
    onCloseDonationEvent,
    orderColumns,
}: _IngresoColumnsProps) => {
    if (orderColumns === undefined) {
        return [];
    }

    const visibleColumnsOrder = [...orderColumns].sort((a, b) => a.orden - b.orden);

    const mapperColumns = visibleColumnsOrder.map((col) => {
        if (col.nombre === 'Acciones') {
            return {
                ...col,
                header: col.field,
                accessor: col.nombre,
                render: (row: _IngresoDashboard) => {
                    const accepted = isIngresoAccepted(row);
                    const ordenPendiente = isOrdenPendiente(row);
                    const generarBolsaHabilitado = canGenerateBolsa(row);
                    const historiaAutorizada = isHistoriaClinicaAutorizada(row);

                    const items: ActionItem[] = [
                        {
                            key: 'fenotipos',
                            label: 'Fenotipos y anticuerpos',
                            name: 'diagnostico',
                            onClick: () => onEditFenotiposAnticuerpos(row),
                        },
                        ...(row.bolsaId
                            ? [
                                  {
                                      key: 'editar-bolsa',
                                      label: 'Editar bolsa',
                                      name: 'control_mascara',
                                      onClick: () => onEditBolsa(row),
                                  },
                              ]
                            : []),
                        {
                            key: 'historia-clinica',
                            label: 'Historia clinica',
                            name: 'encuesta',
                            onClick: () => onOpenHistoriaClinica(row),
                            disabled: ordenPendiente,
                            disabledReason: 'No puede hacer historia clinica con orden pendiente',
                        },
                        {
                            key: 'autoexclusion',
                            label: 'Cuestionario de autoexclusion',
                            name: 'clipboard_check',
                            onClick: () => onOpenCuestionarioAutoexclusion(row),
                        },
                        ...(!accepted
                            ? [
                                  {
                                      key: 'editar-ingreso',
                                      label: 'Editar ingreso',
                                      name: 'pencil',
                                      onClick: () => onEdit(row),
                                  },
                                  {
                                      key: 'generar-bolsa',
                                      label: 'Generar bolsa',
                                      name: 'donador',
                                      onClick: () => onGenerateBolsa(row),
                                      disabled: !generarBolsaHabilitado,
                                      disabledReason:
                                          'Hay que autorizar la historia clínica para poder generar una bolsa',
                                  },
                                  {
                                      key: 'cerrar-evento',
                                      label: 'Cerrar evento de donacion',
                                      name: 'check2_all',
                                      iconClassName: 'fill-green-600',
                                      onClick: () => onCloseDonationEvent(row),
                                  },
                              ]
                            : []),
                        {
                            key: 'cancelar',
                            label: 'Cancelar ingreso',
                            name: 'ban',
                            danger: true,
                            onClick: () => onCancel(row),
                        },
                        {
                            key: 'ordenes-lab',
                            label: 'Ordenes laboratorio',
                            name: 'prescription2',
                            onClick: () => onOpenOrdenesLaboratorio(row),
                        },
                        ...(accepted
                            ? [
                                  {
                                      key: 'orden-bolsas',
                                      label: 'Orden de la bolsa',
                                      name: 'prescription2',
                                      onClick: () => onOpenOrdenBolsas(row),
                                  },
                              ]
                            : []),
                        {
                            key: 'reprint-ingreso',
                            label: 'Reimpresión etiquetas ingreso',
                            name: 'printer_blood',
                            onClick: () => onReprintIngreso(row),
                        },
                        {
                            key: 'reprint-donador',
                            label: 'Reimpresión etiquetas donador',
                            name: 'printer_person',
                            onClick: () => onReprintDonador(row),
                        },
                        ...(historiaAutorizada
                            ? [
                                  {
                                      key: 'imprimir-historia-clinica',
                                      label: 'Reimpresión historia clinica',
                                      name: 'printer',
                                      onClick: () => onPrintHistoriaClinica(row),
                                  },
                                  {
                                      key: 'visualizar-reporte-historia-clinica',
                                      label: 'Visualizar reporte historia clínica',
                                      name: 'eye',
                                      onClick: () => onViewReportHistoriaClinica(row),
                                  },
                              ]
                            : []),
                    ];

                    return (
                        <ActionsDropdown
                            items={items}
                            ariaLabel="Acciones del ingreso"
                            height={220}
                            gap={4}
                        />
                    );
                },
                width: '80px',
            };
        }

        return {
            ...col,
            accessor:
                ingresoColumnAliases[normalizeColumnKey(col.nombre)]?.[0] ??
                ingresoColumnAliases[normalizeColumnKey(col.field)]?.[0] ??
                lowerFirst(col.nombre),
            header: col.field,
            render: (row: _IngresoDashboard) =>
                renderRowValue(row, col.nombre, col.field, onOpenAlmacenBolsa),
            cellStyle: (row: _IngresoDashboard) => {
                const key = normalizeColumnKey(col.nombre ?? col.field);

                if (GRUPO_SANGUINEO_KEYS.includes(key)) {
                    return { padding: 0, height: '1px' };
                }

                const bg = getRowColor(row, key);
                return bg ? { backgroundColor: bg, color: getContrastTextColor(bg) } : undefined;
            },
            width:
                col.nombre === 'Donador' ||
                col.nombre === 'Paciente' ||
                col.nombre === 'Comentarios'
                    ? '260px'
                    : col.nombre === 'MotivoRechazo' || col.nombre === 'Complemento'
                      ? '200px'
                      : col.nombre === 'Bolsa' || col.nombre === 'Clave'
                        ? '140px'
                        : col.nombre === 'UsuarioCreo' || col.nombre === 'UsuarioModifico'
                          ? '180px'
                          : col.nombre === 'FechaCreo' || col.nombre === 'FechaModifico'
                            ? '140px'
                            : '120px',
        };
    });

    return mapperColumns;
};
