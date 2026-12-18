import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Devoluciones,
    _DevolucionesRequest,
    _DevolucionesResponse,
} from 'models/administracion/catalogos/devoluciones';
import type { _SchemaDevoluciones } from 'pages/administracion/catalogos/devoluciones/schemaDevoluciones';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const devolucionMapper = {
    fromApi: (data: _ResponseApiData<_DevolucionesResponse>): _ResponseApiData<_Devoluciones> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                devolucionId: value.devolucionId,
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
    toApi: (data: _SchemaDevoluciones): _DevolucionesRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
