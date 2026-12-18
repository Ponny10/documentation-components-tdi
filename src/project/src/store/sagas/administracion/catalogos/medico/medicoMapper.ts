import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _Medico,
    _MedicoRequest,
    _MedicoResponse,
} from 'models/administracion/catalogos/medico';
import type { _SchemaMedico } from 'pages/administracion/catalogos/medico/schemaMedico';

const { fromApiOrderColumns } = baseCatalogMapper;

export const medicoMapper = {
    fromApi: (data: _ResponseApiData<_MedicoResponse>): _ResponseApiData<_Medico> => ({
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
    toApi: (data: _SchemaMedico): _MedicoRequest => ({
        ...data,
    }),
    fromApiOrderColumns,
};
