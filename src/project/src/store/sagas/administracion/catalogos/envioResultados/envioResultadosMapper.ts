import type {
    _EnvioResultados,
    _EnvioResultadosRequest,
    _EnvioResultadosResponse,
} from 'models/administracion/catalogos/envioResultados';
import type { _SchemaEnvioResultados } from 'pages/administracion/catalogos/envioResultados/schemaEnvioResultados';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const envioResultadosMapper = {
    fromApi: (
        data: _ResponseApiData<_EnvioResultadosResponse>,
    ): _ResponseApiData<_EnvioResultados> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                envioResultadosId: value.resultadoId,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaEnvioResultados): _EnvioResultadosRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
