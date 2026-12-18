import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Delegacion,
    _DelegacionRequest,
    _DelegacionResponse,
} from 'models/administracion/catalogos/delegaciones';
import type {
    _LugarAtencion,
    _LugarAtencionRequest,
    _LugarAtencionResponse,
} from 'models/administracion/catalogos/lugarAtencion';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';
import type { _SchemaLugarAtencion } from 'pages/administracion/catalogos/lugarAtencion/schemaLugarAtencion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const lugarAtencionMapper = {
    fromApi: (
        data: _ResponseApiData<_LugarAtencionResponse>,
    ): _ResponseApiData<_LugarAtencion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                lugarAtencionId: value.lugarAtencionId,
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
    toApi: (data: _SchemaLugarAtencion): _LugarAtencionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
