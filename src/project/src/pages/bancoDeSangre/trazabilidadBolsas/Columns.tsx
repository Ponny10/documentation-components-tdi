import type { _Column } from 'models/components/table';
import type {
    _TrazabilidadFragmentacion,
    _TrazabilidadBiometria,
    _TrazabilidadComponente,
    _TrazabilidadTransfusion,
    _TrazabilidadSolicitudCompatibilidad,
    _TrazabilidadReservacion,
    _TrazabilidadMovimiento,
} from 'models/bancoDeSangre/trazabilidadBolsas';

export const fragmentacionesColumns: _Column<_TrazabilidadFragmentacion>[] = [
    { accessor: 'bolsaClave', header: 'Bolsa' },
    { accessor: 'fragmentacionClave', header: 'Fragmentación' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'componenteClave', header: 'Clave componente' },
    { accessor: 'volumen', header: 'Volumen' },
    { accessor: 'fechaFragmentacion', header: 'Fecha de fragmentación' },
];

export const componentesColumns: _Column<_TrazabilidadComponente>[] = [
    { accessor: 'bajaClave', header: 'Clave de baja' },
    { accessor: 'bolsaClave', header: 'Bolsa' },
    { accessor: 'fragmentacionClave', header: 'Fragmentación' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'motivo', header: 'Motivo' },
    { accessor: 'responsable', header: 'Responsable' },
    { accessor: 'volumen', header: 'Volumen' },
    { accessor: 'fechaMovimiento', header: 'Fecha de movimiento' },
];

export const transfusionesColumns: _Column<_TrazabilidadTransfusion>[] = [
    { accessor: 'transfusionClave', header: 'Clave de transfusión' },
    { accessor: 'bolsaClave', header: 'Bolsa' },
    { accessor: 'fragmentacionClave', header: 'Fragmentación' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'paciente', header: 'Paciente' },
    { accessor: 'volumen', header: 'Volumen' },
    { accessor: 'fechaTransfusion', header: 'Fecha de transfusión' },
    { accessor: 'responsable', header: 'Responsable' },
    { accessor: 'estado', header: 'Estado' },
];

export const solicitudesCompatibilidadColumns: _Column<_TrazabilidadSolicitudCompatibilidad>[] = [
    { accessor: 'compatibilidadId', header: 'ID compatibilidad' },
    { accessor: 'solicitudClave', header: 'Clave de solicitud' },
    { accessor: 'folioOrden', header: 'Folio orden' },
    { accessor: 'bolsaClave', header: 'Bolsa' },
    { accessor: 'fragmentacionClave', header: 'Fragmentación' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'volumen', header: 'Volumen' },
    {
        accessor: 'transfundida',
        header: 'Transfundida',
        render: (row) => (row.transfundida ? 'Sí' : 'No'),
    },
    { accessor: 'fechaCreo', header: 'Fecha de creación' },
];

export const reservacionesColumns: _Column<_TrazabilidadReservacion>[] = [
    { accessor: 'reservacionDetalleId', header: 'ID detalle de reservación' },
    { accessor: 'reservacionClave', header: 'Clave de reservación' },
    { accessor: 'bolsaClave', header: 'Bolsa' },
    { accessor: 'fragmentacionClave', header: 'Fragmentación' },
    { accessor: 'componente', header: 'Componente' },
    { accessor: 'volumen', header: 'Volumen' },
    { accessor: 'paciente', header: 'Paciente' },
    { accessor: 'estado', header: 'Estado' },
    { accessor: 'fechaCaducidad', header: 'Fecha de caducidad' },
    { accessor: 'usuarioCreo', header: 'Usuario creó' },
    { accessor: 'fechaCreo', header: 'Fecha de creación' },
];

export const movimientosColumns: _Column<_TrazabilidadMovimiento>[] = [
    { accessor: 'bolsaClave', header: 'Bolsa' },
    { accessor: 'tipoMovimientoBolsaNombre', header: 'Movimiento' },
    {
        accessor: 'fragmentacionClave',
        header: 'Fragmentación Clave',
        render: (row) => row.fragmentacionClave ?? '—',
    },
    { accessor: 'componenteClave', header: 'Clave componente' },
    { accessor: 'analitoClave', header: 'Clave analito', render: (row) => row.analitoClave ?? '—' },
    {
        accessor: 'analitoDescripcion',
        header: 'Analito',
        render: (row) => row.analitoDescripcion ?? '—',
    },
    { accessor: 'usuarioCreo', header: 'Usuario creó' },
    { accessor: 'fechaCreo', header: 'Fecha de creación' },
];

const biometriaFields: { field: keyof _TrazabilidadBiometria; header: string }[] = [
    { field: 'folioOrden', header: 'Folio orden' },
    { field: 'ingreso', header: 'Ingreso' },
    { field: 'bolsaClave', header: 'Bolsa' },
    { field: 'fragmentacionClave', header: 'Fragmentación' },
    { field: 'estudio', header: 'Estudio' },
    { field: 'analito', header: 'Analito' },
    { field: 'resultado', header: 'Resultado' },
    { field: 'interpretacion', header: 'Interpretación' },
    { field: 'referenciaTexto', header: 'Referencia' },
    { field: 'minimo', header: 'Mínimo' },
    { field: 'maximo', header: 'Máximo' },
    { field: 'minimoGris', header: 'Mínimo gris' },
    { field: 'maximoGris', header: 'Máximo gris' },
    { field: 'unidad', header: 'Unidad' },
    { field: 'colorHex', header: 'Color' },
    { field: 'comentario', header: 'Comentario' },
    { field: 'validado', header: 'Validado' },
    { field: 'usuarioValido', header: 'Usuario validó' },
    { field: 'fechaValido', header: 'Fecha validación' },
    { field: 'usuarioGeneraBolsa', header: 'Usuario genera bolsa' },
    { field: 'fechaGeneraBolsa', header: 'Fecha genera bolsa' },
];

export const biometriaColumns: _Column<_TrazabilidadBiometria>[] = biometriaFields.map(
    ({ field, header }) => ({
        accessor: field,
        header,
        render: (row) => {
            const value = row[field];
            return typeof value === 'boolean'
                ? value
                    ? 'Sí'
                    : 'No'
                : value === ''
                  ? '—'
                  : (value ?? '—');
        },
    }),
);
