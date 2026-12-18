import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _GrupoSanguineo,
    _GrupoSanguineoRequest,
    _GrupoSanguineoResponse,
} from 'models/administracion/catalogos/grupoSanguineo';
import type { _SchemaGrupoSanguineo } from 'pages/administracion/catalogos/grupoSanguineo/schemaGrupoSanguineo';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const grupoSanguineoMapper = {
    fromApi: (
        data: _ResponseApiData<_GrupoSanguineoResponse>,
    ): _ResponseApiData<_GrupoSanguineo> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                grupoSanguineoId: value.grupoSanguineoId,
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
    toApi: (data: _SchemaGrupoSanguineo): _GrupoSanguineoRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
