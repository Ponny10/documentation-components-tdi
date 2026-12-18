import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _ConsultaExternaBolsa,
    _ConsultaExternaBolsaResponse,
} from 'models/consultaExterna/consultaExternaBolsa';

const formatNullableDate = (date: string | null) => (date ? formatDateTime(date) : null);

export const consultaExternaBolsaMapper = {
    fromApi: (
        response: _ResponseApiData<_ConsultaExternaBolsaResponse>,
    ): _ResponseApiData<_ConsultaExternaBolsa> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map((bolsa) => ({
                ...bolsa,
                idUsuarioCreo: bolsa.usuarioCreoFk,
                idUsuarioModifico: bolsa.usuarioModificoFk,
                fechaInicio: formatDateTime(bolsa.fechaInicio),
                fechaFin: formatNullableDate(bolsa.fechaFin),
                fechaEfectiva: formatNullableDate(bolsa.fechaEfectiva),
                fechaProcesamiento: formatNullableDate(bolsa.fechaProcesamiento),
                fechaCreo: formatDateTime(bolsa.fechaCreo),
                fechaModifico: formatNullableDate(bolsa.fechaModifico),
            })),
        },
    }),
    fromApiOrderColumns: baseCatalogMapper.fromApiOrderColumns,
};
