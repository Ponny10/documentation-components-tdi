import type {
    _Procedencia,
    _ProcedenciaRequest,
    _ProcedenciaResponse,
} from 'models/administracion/catalogos/procedencia';
import type { _SchemaProcedencia } from 'pages/administracion/catalogos/procedencia/schemaProcedencia';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const procedenciaMapper = {
    fromApi: (data: _ResponseApiData<_ProcedenciaResponse>): _ResponseApiData<_Procedencia> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                procedenciaId: value.procedenciaId,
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
    toApi: (data: _SchemaProcedencia): _ProcedenciaRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
