import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Convenio,
    _ConvenioRequest,
    _ConvenioResponse,
} from 'models/administracion/catalogos/convenio';
import type { _SchemaConvenio } from 'pages/administracion/catalogos/convenio/schemaConvenio';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const convenioMapper = {
    fromApi: (data: _ResponseApiData<_ConvenioResponse>): _ResponseApiData<_Convenio> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                convenioId: value.convenioId,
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
    toApi: (data: _SchemaConvenio): _ConvenioRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
