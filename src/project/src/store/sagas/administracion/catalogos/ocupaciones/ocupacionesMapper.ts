import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Ocupacion,
    _OcupacionRequest,
    _OcupacionResponse,
} from 'models/administracion/catalogos/ocupaciones';
import type { _SchemaOcupacion } from 'pages/administracion/catalogos/ocupaciones/schemaOcupacion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const ocupacionMapper = {
    fromApi: (data: _ResponseApiData<_OcupacionResponse>): _ResponseApiData<_Ocupacion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ocupacionId: value.ocupacionId,
                clave: value.clave,
                descripcion: value.descripcion,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaOcupacion): _OcupacionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
