import type {
    _TipoMovimiento,
    _TipoMovimientoRequest,
    _TipoMovimientoResponse,
} from 'models/administracion/catalogos/tipoMovimiento';
import type { _SchemaTipoMovimiento } from 'pages/administracion/catalogos/tipoMovimiento/schemaTipoMovimiento';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const tipoMovimientoMapper = {
    fromApi: (
        data: _ResponseApiData<_TipoMovimientoResponse>,
    ): _ResponseApiData<_TipoMovimiento> => ({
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
    toApi: (data: _SchemaTipoMovimiento): _TipoMovimientoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
