import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _GrupoResultadoReferencia,
    _GrupoResultadoReferenciaRequest,
    _GrupoResultadoReferenciaResponse,
} from 'models/administracion/catalogos/grupoResultadoReferencias';
import type { _SchemaGrupoResultadoReferencias } from 'pages/administracion/catalogos/grupoResultadoReferencia/schemaGrupoResultadoReferencias';

const { fromApiOrderColumns } = baseCatalogMapper;

export const grupoResultadoReferenciasMapper = {
    fromApi: (
        data: _ResponseApiData<_GrupoResultadoReferenciaResponse>,
    ): _ResponseApiData<_GrupoResultadoReferencia> => ({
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
    toApi: (data: _SchemaGrupoResultadoReferencias): _GrupoResultadoReferenciaRequest => ({
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
