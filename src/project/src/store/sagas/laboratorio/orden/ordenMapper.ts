import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { formatDateTime } from 'src/utils/formatDates';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _PacienteResponse } from 'models/laboratorio/ordenesMultiples';
import type { _Paciente } from 'models/dashboard/ingreso/FormIngreso';

const COLUMNAS_PACIENTE = [
    'Acciones',
    'ApMaterno',
    'ApPaterno',
    'Clave',
    'Curp',
    'Idee',
    'Nombre',
    'Nss',
    'PacienteId',
    'Sexo',
];

export const ordenMapper = {
    fromApi: (data: _ResponseApiData<_PacienteResponse>): _ResponseApiData<_Paciente> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((pac) => ({
                ...pac,
                apMaterno: pac.apellidoMaterno,
                apPaterno: pac.apellidoPaterno,
                fechaCreo: pac.fechaCreo && formatDateTime(pac.fechaCreo),
                fechaModifico: pac.fechaModifico && formatDateTime(pac.fechaModifico),
                fechaNacimiento: pac.fechaNacimiento && formatDateDdMmYyyy(pac.fechaNacimiento),
            })),
        },
        metadata: data.metadata,
    }),
    fromApiOrderColumnsPacientes: (data: _OrderColumnsResponse[]) =>
        data.filter((col) => COLUMNAS_PACIENTE.includes(col.nombre)),
};
