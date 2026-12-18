import type {
    _Religion,
    _ReligionRequest,
    _ReligionResponse,
} from 'models/administracion/catalogos/religiones';
import type { _SchemaReligion } from 'pages/administracion/catalogos/religiones/schemaReligiones';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const religionMapper = {
    fromApi: (data: _ResponseApiData<_ReligionResponse>): _ResponseApiData<_Religion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                religionId: value.religionId,
                clave: value.clave,
                descripcion: value.descripcion,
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
    toApi: (data: _SchemaReligion): _ReligionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
