import type {
    _Bitacora,
    _BitacoraDetalle,
    _BitacoraDetalleResponse,
    _BitacoraResponse,
} from 'models/seguridad/bitacora';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const bitacoraMapper = {
    fromApi: (data: _ResponseApiData<_BitacoraResponse>): _ResponseApiData<_Bitacora> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                bitacoraId: value.bitacoraId,
                endpoint: value.endpoint,
                fechaCreo: formatDateTime(value.fechaCreo),
                idTipoMovimiento: value.tipoMovimientoFk,
                idUsuarioCreo: value.usuarioCreoFk,
                idVista: value.vistaFk,
                metodoHttp: value.metodoHttp,
                tipoMovimiento: value.tipoMovimiento,
                usuarioCreo: value.usuarioCreo,
                vista: value.vista,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    fromApiDetalle: (value: _BitacoraDetalleResponse): _BitacoraDetalle => ({
        ...value,
        idTipoMovimiento: value.tipoMovimientoFk,
        idUsuarioCreo: value.usuarioCreoFk,
        idVista: value.vistaFk,
        valoresNuevos: value.valoresNuevos,
        valoresPrevios: value.valoresPrevios,
    }),
    fromApiOrderColumns,
};
