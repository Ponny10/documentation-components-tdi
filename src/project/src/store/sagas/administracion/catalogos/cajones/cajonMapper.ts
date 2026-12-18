import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Cajon,
    _CajonRequest,
    _CajonSearchResponse,
} from 'models/administracion/catalogos/cajones';
import type { _SchemaCajon } from 'pages/administracion/catalogos/cajones/schemaCajon';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const cajonMapper = {
    fromApi: (data: _ResponseApiData<_CajonSearchResponse>): _ResponseApiData<_Cajon> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                tanqueCajonId: value.tanqueCajonId,
                tanqueFk: value.tanqueFk,
                tanque: value.tanque,
                clave: value.clave,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: value.fechaModifico ? formatDateTime(value.fechaModifico) : '',
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk ?? 0,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaCajon): _CajonRequest => ({
        clave: data.clave,
        descripcion: data.descripcion ?? '',
    }),
    fromApiOrderColumns,
};
