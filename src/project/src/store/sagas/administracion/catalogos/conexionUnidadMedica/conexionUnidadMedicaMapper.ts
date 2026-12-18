import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import type {
    _ConexionUnidadMedica,
    _ConexionUnidadMedicaRequest,
    _ConexionUnidadMedicaResponse,
} from 'models/administracion/catalogos/conexionUnidadMedica';
import type { _SchemaConexionUnidadMedica } from 'pages/administracion/catalogos/conexionUnidadMedica/schemaConexionUnidadMedica';
import { formatDateTime } from 'src/utils/formatDates';

const { fromApiOrderColumns } = baseCatalogMapper;

export const conexionUnidadMedicaMapper = {
    fromApi: (
        data: _ResponseApiData<_ConexionUnidadMedicaResponse>,
    ): _ResponseApiData<_ConexionUnidadMedica> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.idUsuarioCreo,
                idUsuarioModifico: value.idUsuarioModifico,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaConexionUnidadMedica): _ConexionUnidadMedicaRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
