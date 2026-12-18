import type {
    _EnvioOrdenes,
    _EnvioOrdenesRequest,
    _EnvioOrdenesResponse,
} from 'models/administracion/catalogos/envioOrdenes';
import type { _SchemaEnvioOrdenes } from 'pages/administracion/catalogos/envioOrdenes/schemaEnvioOrdenes';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const envioOrdenesMapper = {
    fromApi: (data: _ResponseApiData<_EnvioOrdenesResponse>): _ResponseApiData<_EnvioOrdenes> => ({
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
    toApi: (data: _SchemaEnvioOrdenes): _EnvioOrdenesRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
