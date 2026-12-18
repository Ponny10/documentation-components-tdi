import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _GrupoRH,
    _GrupoRHRequest,
    _GrupoRHResponse,
} from 'models/administracion/catalogos/grupoRH';
import type { _SchemaGrupoRH } from 'pages/administracion/catalogos/grupoRH/schemaGrupoRH';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const grupoRHMapper = {
    fromApi: (data: _ResponseApiData<_GrupoRHResponse>): _ResponseApiData<_GrupoRH> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                grupoRhId: value.grupoRhId,
                clave: value.clave,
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
    toApi: (data: _SchemaGrupoRH): _GrupoRHRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
