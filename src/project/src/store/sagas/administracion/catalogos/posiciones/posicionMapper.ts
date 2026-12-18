import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Posicion,
    _PosicionRequest,
    _PosicionResponse,
} from 'models/administracion/catalogos/posiciones';
import type { _SchemaPosicion } from 'pages/administracion/catalogos/posiciones/schemaPosicion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

export const posicionMapper = {
    fromApi: (data: _ResponseApiData<_PosicionResponse>): _ResponseApiData<_Posicion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaPosicion): _PosicionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion ?? '',
    }),
    fromApiOrderColumns: (data: _OrderColumnsResponse[]) =>
        baseCatalogMapper.fromApiOrderColumns(data),
};
