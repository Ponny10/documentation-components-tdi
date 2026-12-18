import type {
    _CuentaAcceso,
    _CuentaAccesoRequest,
    _CuentaAccesoResponse,
} from 'models/seguridad/cuentaAcceso';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const cuentaAccesoMapper = {
    fromApi: (data: _ResponseApiData<_CuentaAccesoResponse>): _ResponseApiData<_CuentaAcceso> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                fechaFinalVigencia: formatDateTime(value.fechaFinalVigencia),
                fechaInicialVigencia: formatDateTime(value.fechaInicialVigencia),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _CuentaAccesoRequest): _CuentaAccesoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
