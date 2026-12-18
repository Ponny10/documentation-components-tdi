import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _Delegacion,
    _DelegacionRequest,
    _DelegacionResponse,
} from 'models/administracion/catalogos/delegaciones';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';

const { fromApiOrderColumns } = baseCatalogMapper;
export const delegacionMapper = {
    fromApi: (data: _ResponseApiData<_DelegacionResponse>): _ResponseApiData<_Delegacion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                delegacionId: value.delegacionId,
                clave: value.clave,
                descripcion: value.descripcion,
                prei: value.prei,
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
    toApi: (data: _SchemaDelegacion): _DelegacionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        prei: data.prei,
    }),
    fromApiOrderColumns,
};
