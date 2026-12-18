import type {
    _Municipio,
    _MunicipioRequest,
    _MunicipioResponse,
} from 'models/administracion/catalogos/municipio';
import type { _SchemaMunicipio } from 'pages/administracion/catalogos/municipio/schemaMunicipio';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const municipioMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_MunicipioResponse>): _ResponseApiData<_Municipio> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                ...value,
                estadoId: value.estadoFk,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaMunicipio): _MunicipioRequest => ({
        clave: data.clave,
        estadoFk: data.estadoFk,
        nombre: data.nombre,
    }),
    fromApiOrderColumns,
};
