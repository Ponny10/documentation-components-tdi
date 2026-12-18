import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _Analito,
    _AnalitoRequest,
    _AnalitoResponse,
} from 'models/administracion/catalogos/analito';
import type { _SchemaAnalito } from 'pages/administracion/catalogos/analito/schemaAnalito';

const { fromApiOrderColumns } = baseCatalogMapper;

export const analitoMapper = {
    fromApi: (data: _ResponseApiData<_AnalitoResponse>): _ResponseApiData<_Analito> => ({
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
    toApi: (data: _SchemaAnalito): _AnalitoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
