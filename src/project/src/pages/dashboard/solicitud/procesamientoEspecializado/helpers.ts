import type { _Option } from 'models/components/select';
import type {
    _SolicitudProcesamientoCatalogos,
    _SolicitudProcesamientoDetalleDeleteRequest,
    _SolicitudProcesamientoEspecializado,
    _SolicitudProcesamientoTipo,
} from 'models/dashboard/solicitudProcesamientoEspecializado';

export type _DetalleProcesamientoRow = {
    clave: string;
    deleteRequest: _SolicitudProcesamientoDetalleDeleteRequest;
    detalle: string;
    estatus: string;
    fechaHoraSolicitud: string;
    key: string;
    observaciones?: string | null;
    procesamiento: string;
};

export type _ProcesamientoFlowAction = 'validar' | 'rechazar' | 'iniciar' | 'procesar';

export const toLocalDateTimeInput = (date: Date) =>
    new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

export const normalizeProcesamientoText = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase();

export const getTipoProcesamiento = (descripcion?: string | null): _SolicitudProcesamientoTipo => {
    const value = normalizeProcesamientoText(descripcion);
    if (value.includes('LAVADO')) return 'lavado';
    if (value.includes('RECONSTITUIDO')) return 'reconstituido';
    if (value.includes('IRRADI')) return 'irradiacion';
    return '';
};

export const selectedNumber = (value: string | number | null | undefined) => Number(value || 0);

export const optionalNumber = (value: number | null | undefined) =>
    value && value > 0 ? value : null;

export const optionalText = (value?: string | null) => value?.trim() || null;

export const numberOrNull = (value: string) => {
    const number = Number(value);
    return number > 0 ? number : null;
};

export const fragmentacionToOptions = (
    fragmentaciones: _SolicitudProcesamientoCatalogos['fragmentaciones'],
): _Option[] =>
    fragmentaciones.map((item) => ({
        label: [item.bolsa || item.clave, item.componente].filter(Boolean).join(' - '),
        value: item.fragmentacionFk,
    }));

export const indicationRank = (value?: string | null) => {
    const normalized = normalizeProcesamientoText(value);
    const ranks = [
        'TRASPLANTE DE CEL. PROGENITORAS',
        'TRANSFUSION INTRAUTERINA',
        'NEONATO QUE RECIBIO TRANSFUSION IN UTERO',
        'RECIEN NACIDO CON PESO MENOR',
        'RECEPTOR DE COMPONENTE SANGUINEO DE FAMILIAR',
        'ENFERMEDAD DE HODGKIN',
        'PACIENTES CON INMUNODEFICIENCIA CONGENITA',
        'RECEPTORES DE COMPONENTES SANGUINEOS HLA',
        'PACIENTE CON INMUNOCOMPROMISO',
        'PACIENTE CON HEMOPATIAS MALIGNAS',
        'RECEPTOR DE TRASPLANTE DE ORGANO SOLIDO',
        'RECIEN NACIDO CON PESO MAYOR',
        'OTRO',
    ];
    const index = ranks.findIndex((rank) => normalized.includes(rank));
    return index < 0 ? ranks.length : index;
};

export const isRelativeIndication = (value?: string | null) => indicationRank(value) >= 8;

export const firstActiveHeader = (list: _SolicitudProcesamientoEspecializado[]) =>
    list.find((item) => {
        const status = normalizeProcesamientoText(item.estatus);
        return !status.includes('CANCEL') && !status.includes('RECHAZ');
    });

export const getDetalleRows = (
    row: _SolicitudProcesamientoEspecializado,
): _DetalleProcesamientoRow[] => {
    const base = {
        clave: row.clave,
        estatus: row.estatus,
        fechaHoraSolicitud: row.fechaHoraSolicitud,
        observaciones: row.observaciones,
    };
    const rows: _DetalleProcesamientoRow[] = [];

    if (row.lavado?.solicitudProcesamientoEspecializadoLavadoId) {
        rows.push({
            ...base,
            key: `lavado-${row.lavado.solicitudProcesamientoEspecializadoLavadoId}`,
            procesamiento: 'LAVADO',
            deleteRequest: {
                id: row.lavado.solicitudProcesamientoEspecializadoLavadoId,
                solicitudId: row.solicitudFk,
                tipoDetalle: 'LAVADO',
            },
            detalle: [
                row.lavado.fragmentacionBolsaClave ??
                    row.lavado.fragmentacionClave ??
                    row.lavado.fragmentacionFk,
                row.lavado.fragmentacionComponente,
                `${row.lavado.numeroLavados} lavado(s)`,
            ]
                .filter(Boolean)
                .join(' | '),
        });
    }

    if (row.reconstituido?.solicitudProcesamientoEspecializadoReconstituidoId) {
        rows.push({
            ...base,
            key: `reconstituido-${row.reconstituido.solicitudProcesamientoEspecializadoReconstituidoId}`,
            procesamiento: 'PAQUETE RECONSTITUIDO',
            deleteRequest: {
                id: row.reconstituido.solicitudProcesamientoEspecializadoReconstituidoId,
                solicitudId: row.solicitudFk,
                tipoDetalle: 'RECONSTITUIDO',
            },
            detalle: [
                row.reconstituido.paqueteBolsaClave ??
                    row.reconstituido.paqueteFragmentacionClave ??
                    row.reconstituido.paqueteFragmentacionFk,
                row.reconstituido.paqueteComponente,
                row.reconstituido.plasmaBolsaClave ??
                    row.reconstituido.plasmaFragmentacionClave ??
                    row.reconstituido.plasmaFragmentacionFk,
                row.reconstituido.plasmaComponente,
            ]
                .filter(Boolean)
                .join(' | '),
        });
    }

    if (row.irradiacion?.solicitudProcesamientoEspecializadoIrradiacionId) {
        rows.push({
            ...base,
            key: `irradiacion-${row.irradiacion.solicitudProcesamientoEspecializadoIrradiacionId}`,
            procesamiento: 'IRRADIACION',
            deleteRequest: {
                id: row.irradiacion.solicitudProcesamientoEspecializadoIrradiacionId,
                solicitudId: row.solicitudFk,
                tipoDetalle: 'IRRADIACION',
            },
            detalle: [
                row.irradiacion.fragmentacionBolsaClave ??
                    row.irradiacion.fragmentacionClave ??
                    row.irradiacion.fragmentacionFk,
                row.irradiacion.fragmentacionComponente ?? row.irradiacion.componente,
            ]
                .filter(Boolean)
                .join(' | '),
        });
    }

    return rows;
};
