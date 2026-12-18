import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Rack,
    _RackCompleteResponse,
    _RackDataRequest,
    _RackResponse,
} from 'models/administracion/catalogos/racks';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const mapRack = (
    value: _RackResponse,
    posiciones: _RackCompleteResponse['posiciones'] = [],
): _Rack => ({
    cajon: value.cajon,
    cajonFk: value.cajonFk,
    clave: value.clave,
    fechaCreo: formatDateTime(value.fechaCreo),
    fechaModifico: formatDateTime(value.fechaModifico),
    idUsuarioCreo: value.usuarioCreoFk,
    idUsuarioModifico: value.usuarioModificoFk,
    posiciones: posiciones.map((posicion) => ({
        clave: posicion.clave ?? '',
        fechaCreo: formatDateTime(posicion.fechaCreo),
        fechaModifico: formatDateTime(posicion.fechaModifico),
        idUsuarioCreo: posicion.usuarioCreoFk,
        idUsuarioModifico: posicion.usuarioModificoFk,
        rack: posicion.rack,
        rackFk: posicion.rackFk,
        rackPosicionId: posicion.rackPosicionId,
        usuarioCreo: posicion.usuarioCreo,
        usuarioModifico: posicion.usuarioModifico,
    })),
    rackId: value.rackId,
    tanque: value.tanque,
    tanqueFk: value.tanqueFk,
    usuarioCreo: value.usuarioCreo,
    usuarioModifico: value.usuarioModifico,
});

export const rackMapper = {
    fromApi: (data: _ResponseApiData<_RackResponse>): _ResponseApiData<_Rack> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => mapRack(value)),
        },
        metadata: data.metadata ?? null,
    }),
    fromApiComplete: (data: _RackCompleteResponse): _Rack => mapRack(data.rack, data.posiciones),
    toApi: (data: _RackDataRequest): _RackDataRequest => ({
        cajonFk: data.cajonFk,
        clave: data.clave,
        tanqueFk: data.tanqueFk,
    }),
    fromApiOrderColumns: (data: _OrderColumnsResponse[]) =>
        baseCatalogMapper.fromApiOrderColumns(data),
};
