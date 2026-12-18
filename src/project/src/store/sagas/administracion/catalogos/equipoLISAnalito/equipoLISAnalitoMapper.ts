import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _EquipoLISAnalito,
    _EquipoLISAnalitoRequest,
    _EquipoLISAnalitoResponse,
} from 'models/administracion/catalogos/equipoLISAnalito';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaEquipoLISAnalito } from 'pages/administracion/catalogos/equipoLISAnalito/schemaEquipoLISAnalito';

const { fromApiOrderColumns } = baseCatalogMapper;

export const equipoLISAnalitoMapper = {
    fromApi: (
        data: _ResponseApiData<_EquipoLISAnalitoResponse>,
    ): _ResponseApiData<_EquipoLISAnalito> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                equipoMuestra: value.equipoMuestra,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaEquipoLISAnalito): _EquipoLISAnalitoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
