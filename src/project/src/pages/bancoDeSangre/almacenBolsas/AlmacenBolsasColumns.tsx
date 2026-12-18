import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Column } from 'models/components/table';
import type { _AlmacenBolsa } from 'models/bancoDeSangre/almacenBolsas';
import { GrupoRH as GrupoRHIds } from 'models/administracion/catalogos/grupoRH';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import { GrupoSanguineo as GrupoSanguineoIds } from 'models/administracion/catalogos/grupoSanguineo';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import { EstatusBadge } from 'src/shared/bancoDeSangre/EstatusBolsa';
import { EstatusCaducidad } from 'src/shared/bancoDeSangre/EstatusCaducidad';
import { EstatusSeguridad } from 'src/shared/bancoDeSangre/EstatusSeguridad';
import { TipoSangre } from 'src/shared/bancoDeSangre/TipoSangre';
import { formatDateTime } from 'src/utils/formatDates';

type _ColumnDefinition = {
    field: keyof _AlmacenBolsa;
    nombre: string;
};

export const ALMACEN_BOLSA_COLUMN_DEFINITIONS: _ColumnDefinition[] = [
    { field: 'clave', nombre: 'Clave' },
    { field: 'bolsaSegura', nombre: 'Seguridad' },
    { field: 'estatus', nombre: 'Estatus' },
    { field: 'fechaCaducidad', nombre: 'Caducidad' },
    { field: 'componente', nombre: 'Componente' },
    { field: 'abo', nombre: 'ABO/RH' },
    { field: 'tipoRegistro', nombre: 'Tipo de registro' },
    { field: 'bolsaClave', nombre: 'Bolsa' },
    { field: 'donador', nombre: 'Donador' },
    { field: 'paciente', nombre: 'Paciente' },
    { field: 'referenciaId', nombre: 'Referencia' },
    { field: 'tipoFragmentacionFk', nombre: 'ID tipo fragmentación' },
    { field: 'tipoFragmentacionClave', nombre: 'Clave tipo fragmentación' },
    { field: 'tipoFragmentacionDescripcion', nombre: 'Tipo de fragmentación' },
    { field: 'ingresoClave', nombre: 'Ingreso' },
    { field: 'ingresoFk', nombre: 'ID ingreso' },
    { field: 'pacienteIngreso', nombre: 'Paciente de ingreso' },
    { field: 'pacienteReservacion', nombre: 'Paciente de reservación' },
    { field: 'reservacionFk', nombre: 'ID reservación' },
    { field: 'estatusReservacionFk', nombre: 'ID estatus reservación' },
    { field: 'estatusReservacion', nombre: 'Estatus reservación' },
    { field: 'grupoSanguineoFk', nombre: 'Grupo sanguíneo' },
    { field: 'grupoRhFk', nombre: 'ID grupo RH' },
    { field: 'grupoSanguineoDonadorFk', nombre: 'ID grupo sanguíneo donador' },
    { field: 'grupoRHDonadorFk', nombre: 'ID grupo RH donador' },
    { field: 'componenteFk', nombre: 'ID componente' },
    { field: 'claveComponente', nombre: 'Clave componente' },
    { field: 'volumen', nombre: 'Volumen' },
    { field: 'fechaFragmentacion', nombre: 'Fecha fragmentación' },
    { field: 'fechaCreacionBolsa', nombre: 'Fecha creación bolsa' },
    { field: 'isCaducado', nombre: 'Caducado' },
    { field: 'estatusFragmentacionFk', nombre: 'ID estatus fragmentación' },
    { field: 'estatusClave', nombre: 'Clave estatus' },
    { field: 'observacion', nombre: 'Observación' },
];

const DEFAULT_VISIBLE_FIELDS = new Set<keyof _AlmacenBolsa>([
    'bolsaClave',
    'tipoRegistro',
    'tipoFragmentacionDescripcion',
    'ingresoClave',
    'donador',
    'paciente',
    'componente',
    'grupoSanguineoFk',
    'volumen',
    'fechaCaducidad',
    'estatus',
    'bolsaSegura',
]);

const DATE_FIELDS = new Set<keyof _AlmacenBolsa>(['fechaFragmentacion', 'fechaCreacionBolsa']);

const getCalendarDate = (value: string) => {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    if (!match) return null;
    const [, year, month, day] = match;
    const parts = {
        year: Number(year),
        month: Number(month),
        day: Number(day),
    };
    const parsed = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
    if (
        parsed.getUTCFullYear() !== parts.year ||
        parsed.getUTCMonth() !== parts.month - 1 ||
        parsed.getUTCDate() !== parts.day
    ) {
        return null;
    }
    return parts;
};

const formatCalendarDate = (value: string) => {
    const parts = getCalendarDate(value);
    if (!parts) return value;
    return new Intl.DateTimeFormat('es-MX').format(
        new Date(parts.year, parts.month - 1, parts.day),
    );
};

const daysUntilDate = (value: string) => {
    const parts = getCalendarDate(value);
    if (!parts) return null;
    const expiryDay = Date.UTC(parts.year, parts.month - 1, parts.day);
    const today = new Date();
    const todayDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    return Math.floor((expiryDay - todayDay) / 86400000);
};

export const renderSecurity = (value: boolean | null | undefined) => {
    return <EstatusSeguridad segura={value} />;
};

const isGrupoSanguineo = (value: number): value is GrupoSanguineo =>
    Object.values(GrupoSanguineoIds).some((id) => id === value);

const isGrupoRH = (value: number): value is GrupoRH =>
    Object.values(GrupoRHIds).some((id) => id === value);

export const renderBloodType = (row: _AlmacenBolsa) => {
    const grupoSanguineoFk =
        row.grupoSanguineoFk !== null &&
        row.grupoSanguineoFk !== undefined &&
        isGrupoSanguineo(row.grupoSanguineoFk)
            ? row.grupoSanguineoFk
            : undefined;
    const grupoRHFk =
        row.grupoRhFk !== null && row.grupoRhFk !== undefined && isGrupoRH(row.grupoRhFk)
            ? row.grupoRhFk
            : undefined;

    return (
        <div className="flex h-full min-h-[40px] w-full items-center justify-center">
            <TipoSangre
                grupoSanguineoFk={grupoSanguineoFk}
                grupoRHFk={grupoRHFk}
                fill
                fontSize={24}
            />
        </div>
    );
};

export const renderStatus = (row: _AlmacenBolsa) => {
    const value = row.estatusClave?.trim() || row.estatus?.trim();
    return <EstatusBadge estatus={value} />;
};

export const renderExpiry = (row: _AlmacenBolsa) => {
    const value = row.fechaCaducidad;
    if (row.isCaducado === true) {
        return (
            <div className="flex flex-col items-start gap-1">
                <EstatusCaducidad estatus="Caducada" />
                {value ? <span>{formatCalendarDate(value)}</span> : null}
            </div>
        );
    }
    if (!value) return <EstatusCaducidad estatus="Sin fecha" />;

    const days = daysUntilDate(value);
    if (days !== null && days < 0) {
        return (
            <div className="flex flex-col items-start gap-1">
                <EstatusCaducidad estatus="Caducada" />
                <span>{formatCalendarDate(value)}</span>
            </div>
        );
    }
    if (days === null) return <EstatusCaducidad estatus="Sin fecha" />;
    if (days <= 7) {
        return (
            <div className="flex flex-col items-start gap-1">
                <EstatusCaducidad estatus="Próximo a caducar" />
                <span>{formatCalendarDate(value)}</span>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-start gap-1">
            <EstatusCaducidad estatus="Vigente" />
            <span>{formatCalendarDate(value)}</span>
        </div>
    );
};

const formatValue = (field: keyof _AlmacenBolsa, value: _AlmacenBolsa[keyof _AlmacenBolsa]) => {
    if (value === null || value === undefined || value === '') return '—';
    if (typeof value === 'boolean') return value ? 'Sí' : 'No';

    if (DATE_FIELDS.has(field) && typeof value === 'string') {
        return formatDateTime(value);
    }

    return typeof value === 'number' ? value.toLocaleString('es-MX') : String(value);
};

export const getDefaultAlmacenBolsaOrderColumns = (): _OrderColumns[] =>
    ALMACEN_BOLSA_COLUMN_DEFINITIONS.map((column, index) => ({
        field: String(column.field),
        nombre: column.nombre,
        visible: DEFAULT_VISIBLE_FIELDS.has(column.field),
        orden: index + 1,
    }));

export const getAlmacenBolsaColumns = (orderColumns: _OrderColumns[]): _Column<_AlmacenBolsa>[] =>
    [...orderColumns]
        .sort((first, second) => first.orden - second.orden)
        .map((column) => {
            const field = column.field as keyof _AlmacenBolsa;
            const definition = ALMACEN_BOLSA_COLUMN_DEFINITIONS.find(
                (item) => item.field === field,
            );
            const name = definition?.nombre ?? column.nombre;

            return {
                accessor: field,
                field: column.field,
                header: name,
                nombre: name,
                orden: column.orden,
                visible: column.visible,
                vistaColumnaId: column.vistaColumnaId,
                vistaId: column.vistaId,
                cellStyle:
                    field === 'grupoSanguineoFk' || field === 'abo'
                        ? () => ({ padding: 0, height: '1px' })
                        : undefined,
                render:
                    field === 'grupoSanguineoFk' || field === 'abo'
                        ? (row) => renderBloodType(row)
                        : field === 'estatus' || field === 'estatusClave'
                          ? (row) => renderStatus(row)
                          : field === 'bolsaSegura'
                            ? (row) => renderSecurity(row.bolsaSegura)
                            : field === 'fechaCaducidad'
                              ? (row) => renderExpiry(row)
                              : field === 'isCaducado'
                                ? (row) =>
                                      row.isCaducado === null || row.isCaducado === undefined
                                          ? '—'
                                          : row.isCaducado
                                            ? 'Sí'
                                            : 'No'
                                : field === 'fechaCreacionBolsa'
                                  ? (row) =>
                                        row.fechaCreacionBolsa &&
                                        formatDateTime(row.fechaCreacionBolsa)
                                  : field === 'fechaFragmentacion'
                                    ? (row) =>
                                          row.fechaFragmentacion &&
                                          formatDateTime(row.fechaFragmentacion)
                                    : (row) => formatValue(field, row[field]),
            };
        });
