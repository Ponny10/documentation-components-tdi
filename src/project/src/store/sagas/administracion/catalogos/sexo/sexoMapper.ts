import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _Sexo, _SexoRequest, _SexoResponse } from 'models/administracion/catalogos/sexo';
import type { _SchemaSexo } from 'pages/administracion/catalogos/sexo/schemaSexo';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const sexoMapper = {
    fromApi: (data: _ResponseApiData<_SexoResponse>): _ResponseApiData<_Sexo> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                sexoId: value.sexoId,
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
    toApi: (data: _SchemaSexo): _SexoRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
