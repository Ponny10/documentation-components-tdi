import type { _Estado, _EstadoResponse } from 'models/administracion/catalogos/estado';
import type { _PaisRequest } from 'models/administracion/catalogos/pais';
import type { _SchemaPais } from 'pages/administracion/catalogos/pais/schemaPais';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const estadoMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_EstadoResponse>): _ResponseApiData<_Estado> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                ...value,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                paisId: value.paisFk,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaPais): _PaisRequest => data,
    fromApiOrderColumns,
};
