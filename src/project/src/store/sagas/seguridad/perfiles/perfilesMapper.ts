import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _Perfil, _PerfilRequest, _PerfilResponse } from 'models/seguridad/perfiles';
import type { _SchemaPerfil } from 'pages/seguridad/perfiles/schemaPerfil';

const { fromApiOrderColumns } = baseCatalogMapper;

export const perfilesMapper = {
    fromApi: (data: _ResponseApiData<_PerfilResponse>): _ResponseApiData<_Perfil> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _SchemaPerfil): _PerfilRequest => data,
    fromApiOrderColumns,
};
