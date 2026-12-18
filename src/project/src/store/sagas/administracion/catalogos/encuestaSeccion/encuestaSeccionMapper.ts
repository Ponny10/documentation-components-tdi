import type {
    _EncuestaSeccion,
    _EncuestaSeccionRequest,
    _EncuestaSeccionResponse,
} from 'models/administracion/catalogos/encuestaSeccion';
import type { _SchemaEncuestaSeccion } from 'pages/administracion/catalogos/encuestaSeccion/schemaEncuestaSeccion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

export const encuestaSeccionMapper = {
    fromApi: (
        response: _ResponseApiData<_EncuestaSeccionResponse>,
    ): _ResponseApiData<_EncuestaSeccion> => ({
        data: {
            info: response.data.info,
            results: response.data.results.map((value) => ({
                ...value,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico ?? ''),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: response.metadata,
    }),
    toApi: (data: _SchemaEncuestaSeccion): _EncuestaSeccionRequest => ({
        descripcion: data.descripcion,
        orden: data.orden,
        encuestaFk: data.encuestaFk,
        sexoFk: data.sexoFk,
    }),
    fromApiOrderColumns: baseCatalogMapper.fromApiOrderColumns,
};
