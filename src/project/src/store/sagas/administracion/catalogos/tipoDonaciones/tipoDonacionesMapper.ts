import type {
    _TipoDonacion,
    _TipoDonacionRequest,
    _TipoDonacionResponse,
} from 'models/administracion/catalogos/tiposDonacion';
import type { _SchemaTipoDonacion } from 'pages/administracion/catalogos/tipoDonaciones/schemaTipoDonacion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const tipoDonacionesMapper = {
    fromApi: (data: _ResponseApiData<_TipoDonacionResponse>): _ResponseApiData<_TipoDonacion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                tipoDonacionId: value.tipoDonacionId,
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
    toApi: (data: _SchemaTipoDonacion): _TipoDonacionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
