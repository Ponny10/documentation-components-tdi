import type {
    _TipoTransporte,
    _TipoTransporteRequest,
    _TipoTransporteResponse,
} from 'models/administracion/catalogos/tipoTransporte';
import type { _SchemaTipoTransporte } from 'pages/administracion/catalogos/tipoTransporte/schemaTipoTransporte';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const tipoTransporteMapper = {
    fromApi: (
        data: _ResponseApiData<_TipoTransporteResponse>,
    ): _ResponseApiData<_TipoTransporte> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                tipoTransporteID: value.tipoTransporteID,
                clave: value.clave,
                descripcion: value.descripcion,
                comentario: value.comentario,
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
    toApi: (data: _SchemaTipoTransporte): _TipoTransporteRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        comentario: data.comentario,
    }),
    fromApiOrderColumns,
};
