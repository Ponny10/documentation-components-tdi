import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _Configuracion,
    _ConfiguracionRequest,
    _ConfiguracionResponse,
} from 'models/administracion/catalogos/configuracion';
import type { _SchemaConfiguracion } from 'pages/administracion/catalogos/configuracion/schemaConfiguracion';

const { fromApiOrderColumns } = baseCatalogMapper;

export const configuracionMapper = {
    fromApi: (
        data: _ResponseApiData<_ConfiguracionResponse>,
    ): _ResponseApiData<_Configuracion> => ({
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
    toApi: (data: _SchemaConfiguracion): _ConfiguracionRequest => ({
        valor: data.valor,
    }),
    fromApiOrderColumns,
};
