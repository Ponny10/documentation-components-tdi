import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Indicacion,
    _IndicacionRequest,
    _IndicacionResponse,
} from 'models/administracion/catalogos/indicaciones';
import type { _SchemaIndicacion } from 'pages/administracion/catalogos/indicacion/schemaIndicacion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const indicacionMapper = {
    fromApi: (data: _ResponseApiData<_IndicacionResponse>): _ResponseApiData<_Indicacion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                indicacionId: value.indicacionId,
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
    toApi: (data: _SchemaIndicacion): _IndicacionRequest => ({
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
