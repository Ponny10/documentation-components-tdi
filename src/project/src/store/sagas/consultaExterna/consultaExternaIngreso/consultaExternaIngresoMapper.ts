import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _ConsultaExternaIngreso,
    _ConsultaExternaIngresoResponse,
} from 'models/consultaExterna/consultaExternaIngreso';

export const consultaExternaIngresoMapper = {
    fromApi: (
        response: _ResponseApiData<_ConsultaExternaIngresoResponse>,
    ): _ResponseApiData<_ConsultaExternaIngreso> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((ingreso) => ({
                ...ingreso,
                idUsuarioCreo: ingreso.usuarioCreoFk,
                idUsuarioModifico: ingreso.usuarioModificoFk,
                fechaCreo: formatDateTime(ingreso.fechaCreo),
                fechaModifico: ingreso.fechaModifico ? formatDateTime(ingreso.fechaModifico) : null,
            })),
        },
    }),
    fromApiOrderColumns: baseCatalogMapper.fromApiOrderColumns,
};
