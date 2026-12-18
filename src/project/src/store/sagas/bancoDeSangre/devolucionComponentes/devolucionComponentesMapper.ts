import type {
    _DevolucionComponente,
    _DevolucionComponenteRequest,
    _DevolucionComponenteResponse,
    _DevolucionComponentesDevolucionesResponse,
} from 'models/bancoDeSangre/devolucionComponentes';
import type { _SchemaDevolucionComponentes } from 'pages/bancoDeSangre/devolucionComponentes/schemaDevolucionComponentes';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const devolucionComponentesMapper = {
    fromApi: (
        data: _ResponseApiData<_DevolucionComponenteResponse>,
    ): _ResponseApiData<_DevolucionComponente> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    fromApiDevolucionById: (
        data: _DevolucionComponentesDevolucionesResponse,
    ): _DevolucionComponentesDevolucionesResponse => ({
        ...data,
        fechaCreacion: formatDateTime(data.fechaCreacion),
    }),
    toApi: (data: _SchemaDevolucionComponentes): _DevolucionComponenteRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
