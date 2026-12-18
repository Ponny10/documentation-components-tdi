import type {
    _UnidadMedida,
    _UnidadMedidaRequest,
    _UnidadMedidaResponse,
} from 'models/administracion/catalogos/unidadMedida';
import type { _SchemaUnidadMedida } from 'pages/administracion/catalogos/unidadMedida/schemaUnidadMedida';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const unidadMedidaMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_UnidadMedidaResponse>): _ResponseApiData<_UnidadMedida> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                unidadMedidaId: value.unidadMedidaId,
                descripcion: value.descripcion,
                clave: value.clave,
                simbolo: value.simbolo,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaUnidadMedida): _UnidadMedidaRequest => ({
        descripcion: data.descripcion,
        clave: data.clave,
        simbolo: data.simbolo,
    }),
    fromApiOrderColumns,
};
