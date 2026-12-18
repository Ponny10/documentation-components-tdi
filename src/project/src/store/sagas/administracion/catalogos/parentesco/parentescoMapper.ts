import type {
    _Parentesco,
    _ParentescoRequest,
    _ParentescoResponse,
} from 'models/administracion/catalogos/parentesco';
import type { _SchemaParentesco } from 'pages/administracion/catalogos/parentescos/schemaParentesco';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const parentescoMapper = {
    fromApi: (data: _ResponseApiData<_ParentescoResponse>): _ResponseApiData<_Parentesco> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                parentescoId: value.parentescoId,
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
    toApi: (data: _SchemaParentesco): _ParentescoRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
