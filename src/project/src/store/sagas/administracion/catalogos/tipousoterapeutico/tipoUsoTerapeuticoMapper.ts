import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _SchemaTipoUsoTerapeutico } from 'pages/administracion/catalogos/tipousoTerapeutico/schemaTipoUsoTerapeutico';
import type {
    _TipoUsoTerapeutico,
    _TipoUsoTerapeuticoRequest,
    _TipoUsoTerapeuticoResponse,
} from 'models/administracion/catalogos/tipousoterapeutico';

const { fromApiOrderColumns } = baseCatalogMapper;

export const tipoUsoTerapeuticoMapper = {
    fromApi: (
        data: _ResponseApiData<_TipoUsoTerapeuticoResponse>,
    ): _ResponseApiData<_TipoUsoTerapeutico> => ({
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
    toApi: (data: _SchemaTipoUsoTerapeutico): _TipoUsoTerapeuticoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
