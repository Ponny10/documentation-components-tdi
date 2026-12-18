import type {
    _ReglasInterpretaciones,
    _ReglasInterpretacionesRequest,
    _ReglasInterpretacionesResponse,
} from 'models/administracion/catalogos/reglasInterpretaciones';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _ReglasInterpretacionesFormOutput } from 'pages/administracion/catalogos/reglasInterpretaciones/schemaReglasInterpretaciones';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const reglasInterpretacionesMapper = {
    fromApi: (
        data: _ResponseApiData<_ReglasInterpretacionesResponse>,
    ): _ResponseApiData<_ReglasInterpretaciones> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                reglaInterpretacionesId: value.reglaInterpretacionesId,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
                edadMaxima: value.edadMaxima,
                sexoFk: value.sexoFk,
                sexo: value.sexo,
                tipoEdadMedidaFk: value.tipoEdadMedidaFk,
                tipoEdadMedida: value.tipoEdadMedida,
                tipoMetodoInterpretacionesFk: value.tipoMetodoInterpretacionesFk,
                tipoMetodoInterpretaciones: value.tipoMetodoInterpretaciones,
                analitoFk: value.analitoFk,
                analito: value.analito,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _ReglasInterpretacionesFormOutput): _ReglasInterpretacionesRequest => ({
        edadMaxima: data.edadMaxima,
        sexoFk: data.sexoFk,
        tipoEdadMedidaFk: data.tipoEdadMedidaFk,
        tipoMetodoInterpretacionesFk: data.tipoMetodoInterpretacionesFk,
        analitoFk: data.analitoFk,
    }),
    fromApiOrderColumns,
};
