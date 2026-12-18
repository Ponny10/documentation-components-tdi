import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _Almacen,
    _AlmacenRequest,
    _AlmacenResponse,
} from 'models/administracion/catalogos/almacen';
import type { _SchemaAlmacen } from 'pages/administracion/catalogos/almacen/schemaAlmacen';

const { fromApiOrderColumns } = baseCatalogMapper;

export const almacenMapper = {
    fromApi: (data: _ResponseApiData<_AlmacenResponse>): _ResponseApiData<_Almacen> => ({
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
    toApi: (data: _SchemaAlmacen): _AlmacenRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
