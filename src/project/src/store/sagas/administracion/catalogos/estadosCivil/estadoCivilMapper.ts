import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _EstadoCivil,
    _EstadoCivilRequest,
    _EstadoCivilResponse,
} from 'models/administracion/catalogos/estadosCivil';
import type { _SchemaEstadoCivil } from 'pages/administracion/catalogos/estadosCivil/schemaEstadoCivil';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const estadoCivilMapper = {
    fromApi: (data: _ResponseApiData<_EstadoCivilResponse>): _ResponseApiData<_EstadoCivil> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                estadoCivilId: value.estadoCivilId,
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
    toApi: (data: _SchemaEstadoCivil): _EstadoCivilRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
