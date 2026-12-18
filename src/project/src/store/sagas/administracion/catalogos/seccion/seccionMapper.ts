import type {
    _Seccion,
    _SeccionRequest,
    _SeccionResponse,
} from 'models/administracion/catalogos/seccion';
import type { _SchemaSeccion } from 'pages/administracion/catalogos/seccion/schemaSeccion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const seccionMapper = {
    fromApi: (data: _ResponseApiData<_SeccionResponse>): _ResponseApiData<_Seccion> => ({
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
    toApi: (data: _SchemaSeccion): _SeccionRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
