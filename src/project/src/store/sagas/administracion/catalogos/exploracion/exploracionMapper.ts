import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Exploracion,
    _ExploracionRequest,
    _ExploracionResponse,
} from 'models/administracion/catalogos/exploracion';
import type { _SchemaExploracion } from 'pages/administracion/catalogos/exploracion/schemaExploracion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const exploracionMapper = {
    fromApi: (data: _ResponseApiData<_ExploracionResponse>): _ResponseApiData<_Exploracion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                exploracionId: value.exploracionId,
                clave: value.clave,
                descripcion: value.descripcion,
                orden: value.orden,
                activa: value.activa,
                tipoExploracionFk: value.tipoExploracionFk,
                tipoExploracion: value.tipoExploracion,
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
    toApi: (data: _SchemaExploracion): _ExploracionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        orden: data.orden,
        activa: data.activa,
        tipoExploracionFk: data.tipoExploracionFk,
        //tipoExploracion: data.tipoExploracion,
    }),
    fromApiOrderColumns,
};
