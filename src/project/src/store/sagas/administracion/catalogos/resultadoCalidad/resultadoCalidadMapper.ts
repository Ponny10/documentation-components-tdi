import type {
    _ResultadoCalidad,
    _ResultadoCalidadRequest,
    _ResultadoCalidadResponse,
} from 'models/administracion/catalogos/resultadoCalidad';
import type { _SchemaResultadoCalidad } from 'pages/controlDeCalidad/controles/schemaResultadoCalidad';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const resultadoCalidadMapper = {
    fromApi: (
        data: _ResponseApiData<_ResultadoCalidadResponse>,
    ): _ResponseApiData<_ResultadoCalidad> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                resultadoCalidadId: value.resultadoCalidadId,
                fecha: value.fecha,
                resultado: value.resultado === null ? null : Number(value.resultado),
                calidadResultadoFk: value.calidadResultadoFk,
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
    toApi: (data: _SchemaResultadoCalidad): _ResultadoCalidadRequest => ({
        fecha: data.fecha,
        resultado: data.resultado === '' ? null : Number(data.resultado),
        calidadResultadoFk: data.calidadResultadoFk,
    }),
    fromApiOrderColumns,
};
