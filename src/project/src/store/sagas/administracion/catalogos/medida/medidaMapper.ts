import type {
    _Medida,
    _MedidaRequest,
    _MedidaResponse,
} from 'models/administracion/catalogos/medida';
import type { _SchemaMedida } from 'pages/administracion/catalogos/medida/schemaMedida';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const medidaMapper = {
    fromApi: (data: _ResponseApiData<_MedidaResponse>): _ResponseApiData<_Medida> => ({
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
    toApi: (data: _SchemaMedida): _MedidaRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
