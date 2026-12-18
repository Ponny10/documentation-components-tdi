import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Escolaridad,
    _EscolaridadRequest,
    _EscolaridadResponse,
} from 'models/administracion/catalogos/escolaridades';
import type { _SchemaEscolaridades } from 'pages/administracion/catalogos/escolaridades/schemaEscolaridades';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const escolaridadMapper = {
    fromApi: (data: _ResponseApiData<_EscolaridadResponse>): _ResponseApiData<_Escolaridad> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                escolaridadId: value.escolaridadId,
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
    toApi: (data: _SchemaEscolaridades): _EscolaridadRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
