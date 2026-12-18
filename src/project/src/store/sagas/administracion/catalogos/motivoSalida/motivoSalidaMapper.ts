import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _SchemaMotivoSalida } from 'pages/administracion/catalogos/motivoSalida/schemaMotivoSalida';
import type {
    _MotivoSalida,
    _MotivoSalidaRequest,
    _MotivoSalidaResponse,
} from 'models/administracion/catalogos/motivoSalida';

const { fromApiOrderColumns } = baseCatalogMapper;

export const motivoSalidaMapper = {
    fromApi: (data: _ResponseApiData<_MotivoSalidaResponse>): _ResponseApiData<_MotivoSalida> => ({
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
    toApi: (data: _SchemaMotivoSalida): _MotivoSalidaRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
