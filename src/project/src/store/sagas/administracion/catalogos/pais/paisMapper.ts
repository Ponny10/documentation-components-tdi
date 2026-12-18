import type { _Pais, _PaisRequest, _PaisResponse } from 'models/administracion/catalogos/pais';
import type { _SchemaPais } from 'pages/administracion/catalogos/pais/schemaPais';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const paisMapper = {
    fromApi: ({ data, metadata }: _ResponseApiData<_PaisResponse>): _ResponseApiData<_Pais> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                fechaModifico: formatDateTime(value.fechaModifico),
                fechaCreo: formatDateTime(value.fechaCreo),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                nombre: value.nombre,
                paisId: value.paisId,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
                clave: value.clave,
                descripcion: value.descripcion,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaPais): _PaisRequest => ({
        clave: data.clave,
        nombre: data.nombre,
    }),
    fromApiOrderColumns,
};
