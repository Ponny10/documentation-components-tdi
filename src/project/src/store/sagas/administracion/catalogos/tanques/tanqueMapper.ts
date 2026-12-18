import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _Tanque,
    _TanqueCajonResponse,
    _TanqueCompleteResponse,
    _TanqueRequest,
    _TanqueResponse,
} from 'models/administracion/catalogos/tanques';

const { fromApiOrderColumns } = baseCatalogMapper;

const mapTanque = (
    tanque: _TanqueResponse,
    tanquesCajones: _TanqueCajonResponse[] = [],
): _Tanque => ({
    activo: tanque.activo,
    clave: tanque.clave,
    descripcion: tanque.descripcion,
    fechaCreo: formatDateTime(tanque.fechaCreo),
    fechaModifico: tanque.fechaModifico ? formatDateTime(tanque.fechaModifico) : '',
    idUsuarioCreo: tanque.usuarioCreoFk,
    idUsuarioModifico: tanque.usuarioModificoFk,
    tanqueId: tanque.tanqueId,
    tanquesCajones: tanquesCajones.map((cajon) => ({
        clave: cajon.clave,
        fechaCreo: formatDateTime(cajon.fechaCreo),
        fechaModifico: cajon.fechaModifico ? formatDateTime(cajon.fechaModifico) : '',
        idUsuarioCreo: cajon.usuarioCreoFk,
        idUsuarioModifico: cajon.usuarioModificoFk,
        tanque: cajon.tanque,
        tanqueCajonId: cajon.tanqueCajonId,
        tanqueFk: cajon.tanqueFk,
        usuarioCreo: cajon.usuarioCreo,
        usuarioModifico: cajon.usuarioModifico,
    })),
    usuarioCreo: tanque.usuarioCreo,
    usuarioModifico: tanque.usuarioModifico,
});

export const tanqueMapper = {
    fromApi: (data: _ResponseApiData<_TanqueResponse>): _ResponseApiData<_Tanque> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => mapTanque(value)),
        },
        metadata: data.metadata ?? null,
    }),
    fromApiComplete: (data: _TanqueCompleteResponse): _Tanque =>
        mapTanque(data.tanque, data.tanquesCajones),
    toApi: (data: _TanqueRequest): _TanqueRequest => data,
    fromApiOrderColumns,
};
