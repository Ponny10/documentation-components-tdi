import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _ConfiguracionToken,
    _ConfiguracionTokenRequest,
    _ConfiguracionTokenResponse,
} from 'models/general/configuracionToken';
import type { _SchemaConfiguracionToken } from 'pages/dashboard/configuracionToken/schemaConfiguracionToken';

const { fromApiOrderColumns } = baseCatalogMapper;

export const configuracionTokenMapper = {
    fromApi: (
        data: _ResponseApiData<_ConfiguracionToken>,
    ): _ResponseApiData<_ConfiguracionToken> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.idUsuarioCreo,
                idUsuarioModifico: value.idUsuarioModifico,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaConfiguracionToken): _ConfiguracionTokenRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
