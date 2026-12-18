import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _Dedo, _DedoRequest, _DedoResponse } from 'models/administracion/catalogos/dedos';
import type { _SchemaDedo } from 'pages/administracion/catalogos/dedo/schemaDedo';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const dedoMapper = {
    fromApi: (data: _ResponseApiData<_DedoResponse>): _ResponseApiData<_Dedo> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                dedoId: value.dedoId,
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
    toApi: (data: _SchemaDedo): _DedoRequest => ({
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
