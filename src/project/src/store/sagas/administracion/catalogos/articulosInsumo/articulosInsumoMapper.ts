import type {
    _ArticulosInsumo,
    _ArticulosInsumoRequest,
    _ArticulosInsumoResponse,
} from 'models/administracion/catalogos/articulosInsumo';
import type { _SchemaArticulosInsumo } from 'pages/administracion/catalogos/articulosInsumo/schemaArticulosInsumo';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const articulosInsumoMapper = {
    fromApi: (
        data: _ResponseApiData<_ArticulosInsumoResponse>,
    ): _ResponseApiData<_ArticulosInsumo> => ({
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
    toApi: (data: _SchemaArticulosInsumo): _ArticulosInsumoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
