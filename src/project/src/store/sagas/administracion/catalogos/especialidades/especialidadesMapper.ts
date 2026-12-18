import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Especialidad,
    _EspecialidadesRequest,
    _EspecialidadesResponse,
} from 'models/administracion/catalogos/especialidades';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';
import type { _SchemaEspecialidades } from 'pages/administracion/catalogos/especialidades/schemaEspecialidades';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const especialidadMapper = {
    fromApi: (
        data: _ResponseApiData<_EspecialidadesResponse>,
    ): _ResponseApiData<_Especialidad> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                especialidadId: value.especialidadId,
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
    toApi: (data: _SchemaEspecialidades): _EspecialidadesRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
