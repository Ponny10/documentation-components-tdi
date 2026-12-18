import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Column } from 'models/components/table';
import type { _SolicitudRow, _SolicitudState } from 'models/dashboard/solicitud';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { formatDateTime } from 'utils/formatDates';
import {
    formatValue,
    getMotivoCancelacion,
    getSolicitudStatusBadgeClass,
    getSolicitudStatusClass,
    isSolicitudCancelada,
    isSolicitudTransfundida,
} from './helpers';
import type { ActionItem } from 'components/ActionsDropdown';
import ActionsDropdown from 'components/ActionsDropdown';

type _SolicitudColumnActions = {
    cancel: (row: _SolicitudRow) => void;
    eventosAdversos: (row: _SolicitudRow) => void;
    ordenes: (row: _SolicitudRow) => void;
    procesamiento: (row: _SolicitudRow) => void;
    reprint: (row: _SolicitudRow) => void;
    imprimirReporte: (row: _SolicitudRow) => void;
    visualizarReporte: (row: _SolicitudRow) => void;
    transfusiones: (row: _SolicitudRow) => void;
    transfusionesView: (row: _SolicitudRow) => void;
    view: (row: _SolicitudRow) => void;
    compatibilidades: (row: _SolicitudRow) => void;
};

const colored = (row: _SolicitudRow, value?: string | number | null) => (
    <span className={getSolicitudStatusClass(row.estatus)}>{value ?? ''}</span>
);
const yesNo = (value?: boolean | null) => (value ? 'Sí' : 'No');

const renderBloodType = (row: _SolicitudRow) => {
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
};

const when = (condition: boolean, ...entries: ActionItem[]): ActionItem[] =>
    condition ? entries : [];

export const getSolicitudColumns = (
    orderColumns: _OrderColumns[],
    actions: _SolicitudColumnActions,
    impresionesEnProceso: _SolicitudState['impresionesEnProceso'],
): _Column<_SolicitudRow>[] => {
    const renderActions = (row: _SolicitudRow) => {
        const canceled = isSolicitudCancelada(row.estatus);
        const transfundida = isSolicitudTransfundida(row.estatus);

        const items: ActionItem[] = [
            {
                key: 'ver',
                label: 'Visualizar',
                name: 'eye',
                onClick: () => actions.view(row),
            },
            {
                key: 'reprint',
                label: 'Reimpresión etiquetas solicitud',
                name: 'printer',
                onClick: () => actions.reprint(row),
                disabled: impresionesEnProceso.etiquetas.includes(row.solicitudId),
                disabledReason: 'Las etiquetas de esta solicitud se están imprimiendo.',
            },
            {
                key: 'imprimir-reporte',
                label: 'Imprimir reporte de solicitud',
                name: 'printer',
                onClick: () => actions.imprimirReporte(row),
                disabled: impresionesEnProceso.reporte.includes(row.solicitudId),
                disabledReason: 'El reporte de esta solicitud se está imprimiendo.',
            },
            {
                key: 'visualizar-reporte',
                label: 'Visualizar reporte de solicitud',
                name: 'eye',
                onClick: () => actions.visualizarReporte(row),
                disabled: impresionesEnProceso.visualizacion.includes(row.solicitudId),
                disabledReason: 'Se está obteniendo el reporte de esta solicitud.',
            },
            {
                key: 'cancelar',
                label: canceled
                    ? `Motivo: ${getMotivoCancelacion(row) || 'Sin motivo registrado'}`
                    : 'Cancelar',
                name: 'ban',
                danger: !canceled,
                onClick: () => actions.cancel(row),
            },
            ...when(
                !canceled,
                {
                    key: 'ordenes',
                    label: 'Órdenes laboratorio',
                    name: 'prescription2',
                    onClick: () => actions.ordenes(row),
                },
                {
                    key: 'procesamiento',
                    label: 'Procesamiento especializado FBS-30',
                    name: 'wrench',
                    onClick: () => actions.procesamiento(row),
                },
                ...when(transfundida, {
                    key: 'eventos-adversos',
                    label: 'Eventos adversos',
                    name: 'message_square_warning',
                    onClick: () => actions.eventosAdversos(row),
                }),
                {
                    key: 'compatibilidades',
                    label: 'Compatibilidades',
                    name: 'heart_handshake',
                    onClick: () => actions.compatibilidades(row),
                },
            ),
            {
                key: 'transfusiones',
                label: 'Transfusiones',
                name: 'blood_transfusion',
                onClick: () => actions.transfusiones(row),
            },
            {
                key: 'transfusiones-view',
                label: 'Visualizar Transfusión',
                name: 'blood_transfusion_view',
                onClick: () => actions.transfusionesView(row),
            },
        ];

        return (
            <ActionsDropdown
                items={items}
                ariaLabel="Acciones de la solicitud"
                width={320}
                height={220}
                gap={4}
            />
        );
    };

    const definitions: Record<string, _Column<_SolicitudRow>> = {
        acciones: {
            accessor: 'acciones',
            field: 'acciones',
            header: 'Acciones',
            nombre: 'Acciones',
            sortable: false,
            width: '80px',
            render: renderActions,
        },
        folio: {
            accessor: 'folio',
            field: 'folio',
            header: 'Folio',
            nombre: 'Folio',
            sortable: false,
            render: (row) => colored(row, formatValue(row.folio)),
        },
        paciente: {
            accessor: 'paciente',
            field: 'paciente',
            header: 'Paciente',
            nombre: 'Paciente',
            sortable: false,
            render: (row) => colored(row, formatValue(row.paciente)),
        },
        componentesSolicitados: {
            accessor: 'componentesSolicitados',
            field: 'componentesSolicitados',
            header: 'Componentes',
            nombre: 'Componentes',
            sortable: false,
            render: (row) =>
                colored(row, formatValue(row.componentesDetalle) || row.componentesSolicitados),
        },
        estatus: {
            accessor: 'estatus',
            field: 'estatus',
            header: 'Estatus',
            nombre: 'Estatus',
            sortable: false,
            render: (row) => (
                <span
                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getSolicitudStatusBadgeClass(row.estatus)}`}>
                    {formatValue(row.estatus) || 'Sin estatus'}
                </span>
            ),
        },
        gpoSang: {
            accessor: 'gpoSang',
            field: 'gpoSang',
            header: 'Grupo',
            nombre: 'Grupo',
            sortable: false,
            render: renderBloodType,
            cellStyle: () => ({ padding: 0, height: '1px' }),
        },
        servicio: {
            accessor: 'servicio',
            field: 'servicio',
            header: 'Servicio',
            nombre: 'Servicio',
            sortable: false,
            render: (row) => colored(row, formatValue(row.servicio)),
        },
        medico: {
            accessor: 'medico',
            field: 'medico',
            header: 'Médico',
            nombre: 'Médico',
            sortable: false,
            render: (row) => colored(row, formatValue(row.medico)),
        },
        diagnostico: {
            accessor: 'diagnostico',
            field: 'diagnostico',
            header: 'Diagnóstico',
            nombre: 'Diagnóstico',
            sortable: false,
            render: (row) => colored(row, formatValue(row.diagnostico)),
        },
        fechaHoraSolicitud: {
            accessor: 'fechaHoraSolicitud',
            field: 'fechaHoraSolicitud',
            header: 'Fecha/hora solicitud',
            nombre: 'Fecha/hora solicitud',
            sortable: false,
            render: (row) => colored(row, formatDateTime(row.fechaHoraSolicitud)),
        },
        numCama: {
            accessor: 'numCama',
            field: 'numCama',
            header: 'Número de cama',
            nombre: 'Número de cama',
            sortable: false,
            render: (row) => colored(row, formatValue(row.numCama)),
        },
        volumenSolicitadoMl: {
            accessor: 'volumenSolicitadoMl',
            field: 'volumenSolicitadoMl',
            header: 'Volumen solicitado ml',
            nombre: 'Volumen solicitado ml',
            sortable: false,
            render: (row) => colored(row, row.volumenSolicitadoMl),
        },
        aplicacionInmediataOQuirofanoMl: {
            accessor: 'aplicacionInmediataOQuirofanoMl',
            field: 'aplicacionInmediataOQuirofanoMl',
            header: 'Aplicación inmediata o quirófano ml',
            nombre: 'Aplicación inmediata o quirófano ml',
            sortable: false,
            render: (row) => colored(row, row.aplicacionInmediataOQuirofanoMl),
        },
        enReservaMl: {
            accessor: 'enReservaMl',
            field: 'enReservaMl',
            header: 'En reserva ml',
            nombre: 'En reserva ml',
            sortable: false,
            render: (row) => colored(row, row.enReservaMl),
        },
        seIgnoraGrupoSanguineo: {
            accessor: 'seIgnoraGrupoSanguineo',
            field: 'seIgnoraGrupoSanguineo',
            header: 'Ignora grupo sanguíneo',
            nombre: 'Ignora grupo sanguíneo',
            sortable: false,
            render: (row) => colored(row, yesNo(row.seIgnoraGrupoSanguineo)),
        },
        hto: {
            accessor: 'hto',
            field: 'hto',
            header: 'Hematocrito',
            nombre: 'Hematocrito',
            sortable: false,
            render: (row) => colored(row, row.hto),
        },
        hb: {
            accessor: 'hb',
            field: 'hb',
            header: 'Hemoglobina',
            nombre: 'Hemoglobina',
            sortable: false,
            render: (row) => colored(row, row.hb),
        },
        plaq: {
            accessor: 'plaq',
            field: 'plaq',
            header: 'Plaquetas',
            nombre: 'Plaquetas',
            sortable: false,
            render: (row) => colored(row, row.plaq),
        },
        externo: {
            accessor: 'externo',
            field: 'externo',
            header: 'Externo',
            nombre: 'Externo',
            sortable: false,
            render: (row) => colored(row, yesNo(row.externo)),
        },
        hospitalizado: {
            accessor: 'hospitalizado',
            field: 'hospitalizado',
            header: 'Hospitalizado',
            nombre: 'Hospitalizado',
            sortable: false,
            render: (row) => colored(row, yesNo(row.hospitalizado)),
        },
        transfusionesPrevias: {
            accessor: 'transfusionesPrevias',
            field: 'transfusionesPrevias',
            header: 'Transfusiones previas',
            nombre: 'Transfusiones previas',
            sortable: false,
            render: (row) => colored(row, yesNo(row.transfusionesPrevias)),
        },
        fechaUltimaTransfusion: {
            accessor: 'fechaUltimaTransfusion',
            field: 'fechaUltimaTransfusion',
            header: 'Fecha última transfusión',
            nombre: 'Fecha última transfusión',
            sortable: false,
            render: (row) => colored(row, formatDateTime(row.fechaUltimaTransfusion)),
        },
        reaccionesTransfusionales: {
            accessor: 'reaccionesTransfusionales',
            field: 'reaccionesTransfusionales',
            header: 'Reacciones transfusionales',
            nombre: 'Reacciones transfusionales',
            sortable: false,
            render: (row) => colored(row, yesNo(row.reaccionesTransfusionales)),
        },
        detalleReaccionTransfusional: {
            accessor: 'detalleReaccionTransfusional',
            field: 'detalleReaccionTransfusional',
            header: 'Detalle reacción transfusional',
            nombre: 'Detalle reacción transfusional',
            sortable: false,
            render: (row) => colored(row, formatValue(row.detalleReaccionTransfusional)),
        },
        embarazosPrevios: {
            accessor: 'embarazosPrevios',
            field: 'embarazosPrevios',
            header: 'Embarazos previos',
            nombre: 'Embarazos previos',
            sortable: false,
            render: (row) => colored(row, yesNo(row.embarazosPrevios)),
        },
        numeroGestaciones: {
            accessor: 'numeroGestaciones',
            field: 'numeroGestaciones',
            header: 'Número de gestaciones',
            nombre: 'Número de gestaciones',
            sortable: false,
            render: (row) => colored(row, row.numeroGestaciones),
        },
        neonatoEnfermedadHemolitica: {
            accessor: 'neonatoEnfermedadHemolitica',
            field: 'neonatoEnfermedadHemolitica',
            header: 'Neonato enfermedad hemolítica',
            nombre: 'Neonato enfermedad hemolítica',
            sortable: false,
            render: (row) => colored(row, yesNo(row.neonatoEnfermedadHemolitica)),
        },
        indicacionTransfusion: {
            accessor: 'indicacionTransfusion',
            field: 'indicacionTransfusion',
            header: 'Indicación transfusión',
            nombre: 'Indicación transfusión',
            sortable: false,
            render: (row) => colored(row, formatValue(row.indicacionTransfusion)),
        },
        fechaHoraTransfusion: {
            accessor: 'fechaHoraTransfusion',
            field: 'fechaHoraTransfusion',
            header: 'Fecha/hora transfusión',
            nombre: 'Fecha/hora transfusión',
            sortable: false,
            render: (row) => colored(row, formatDateTime(row.fechaHoraTransfusion)),
        },
    };

    return [...orderColumns]
        .sort((a, b) => a.orden - b.orden)
        .map((column) => ({
            ...(definitions[column.field] ?? {
                accessor: column.field as keyof _SolicitudRow,
                field: column.field,
                header: column.nombre,
                nombre: column.nombre,
                sortable: false,
            }),
            ...column,
            header: column.nombre,
        }));
};
