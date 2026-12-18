import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import type {
    _LocalidadResponse,
    _Localidad,
    _LocalidadesRequest,
} from 'models/administracion/catalogos/localidad';
import { formatDateTime } from 'src/utils/formatDates';
import type { _SchemaLocalidad } from 'pages/administracion/catalogos/localidad/schemaLocalidad';

const { fromApiOrderColumns } = baseCatalogMapper;

export const localidadMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_LocalidadResponse>): _ResponseApiData<_Localidad> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                ...value,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idLocalidad: value.localidadId,
                idMunicipio: value.municipioFk,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaLocalidad): _LocalidadesRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
