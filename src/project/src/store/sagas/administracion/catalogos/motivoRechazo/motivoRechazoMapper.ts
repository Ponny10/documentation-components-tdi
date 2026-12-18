import type {
    _MotivoRechazo,
    _MotivoRechazoRequest,
    _MotivoRechazoResponse,
} from 'models/administracion/catalogos/motivoRechazo';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _SchemaMotivoRechazo } from 'pages/administracion/catalogos/motivoRechazo/schemaMotivoRechazo';

const { fromApiOrderColumns } = baseCatalogMapper;

export const motivoRechazoMapper = {
    fromApi: (
        data: _ResponseApiData<_MotivoRechazoResponse>,
    ): _ResponseApiData<_MotivoRechazo> => ({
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
    toApi: (data: _SchemaMotivoRechazo): _MotivoRechazoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
