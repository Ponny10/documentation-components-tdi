import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _SchemaUnidadMedica } from 'pages/administracion/catalogos/unidadMedica/schemaUnidadMedica';
import type {
    _UnidadMedica,
    _UnidadMedicaRequest,
    _UnidadMedicaResponse,
} from 'models/administracion/catalogos/unidadMedica';

const { fromApiOrderColumns } = baseCatalogMapper;

export const unidadMedicaMapper = {
    fromApi: (data: _ResponseApiData<_UnidadMedicaResponse>): _ResponseApiData<_UnidadMedica> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaUnidadMedica): _UnidadMedicaRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
