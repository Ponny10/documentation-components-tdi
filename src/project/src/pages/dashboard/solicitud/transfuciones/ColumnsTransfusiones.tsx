import { formatDateTime } from 'src/utils/formatDates';
import { Svg } from 'components/Svg';
import type { _Column } from 'models/components/table';
import type { _SolicitudTransfusion } from 'models/dashboard/solicitud';

const formatValue = (value: string | number | null) => value ?? '';

export const getColumnsTransfusiones = (
    onDelete: (transfusionId: number | null) => void,
    readOnly: boolean,
): _Column<_SolicitudTransfusion>[] => [
    ...(!readOnly
        ? [
              {
                  accessor: 'acciones',
                  header: 'Acciones',
                  sortable: false,
                  width: '80px',
                  render: (row: _SolicitudTransfusion) => (
                      <Svg
                          name="x"
                          size={18}
                          tooltip="Eliminar"
                          onClick={() => onDelete(row.transfusionId)}
                      />
                  ),
              },
          ]
        : []),
    { accessor: 'solicitud', header: 'Solicitud', sortable: false },
    { accessor: 'componente', header: 'Componente', sortable: false },
    { accessor: 'fragmentacionClave', header: 'Fragmentación Clave', sortable: false },
    { accessor: 'claveDonador', header: 'Clave Donador', sortable: false },
    { accessor: 'donador', header: 'Donador', sortable: false, width: '180px' },
    {
        accessor: 'fechaCaducidad',
        header: 'Fecha Caducidad',
        sortable: false,
        render: (row) => formatDateTime(row.fechaCaducidad),
        width: '160px',
    },
    {
        accessor: 'temperatura',
        header: 'Temperatura',
        sortable: false,
        render: (row) => (row.temperatura === null ? '' : row.temperatura.toFixed(2)),
    },
    {
        accessor: 'fechaTransfusion',
        header: 'Fecha Transfusion',
        sortable: false,
        render: (row) => formatDateTime(row.fechaTransfusion),
        width: '160px',
    },
    {
        accessor: 'eventoAdverso',
        header: 'Evento Adverso',
        sortable: false,
        render: (row) => formatValue(row.eventoAdverso),
    },
    { accessor: 'estadoTransfusion', header: 'Estado Transfusion', sortable: false },
];
