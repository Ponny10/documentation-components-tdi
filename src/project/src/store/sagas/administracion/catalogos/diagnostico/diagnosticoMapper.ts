import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Delegacion,
    _DelegacionResponse,
} from 'models/administracion/catalogos/delegaciones';
import type {
    _Diagnostico,
    _DiagnosticoResponse,
    _DiagnosticoRequest,
} from 'models/administracion/catalogos/diagnostico';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import type { _SchemaDelegacion } from 'pages/administracion/catalogos/delegacion/schemaDelegacion';
import type { _SchemaDiagnostico } from 'pages/administracion/catalogos/diagnostico/schemaDiagnostico';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const diagnosticoMapper = {
    fromApi: (data: _ResponseApiData<_DiagnosticoResponse>): _ResponseApiData<_Diagnostico> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                diagnosticoId: value.diagnosticoId,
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
    toApi: (data: _SchemaDiagnostico): Omit<_DiagnosticoRequest, 'diagnosticoId'> => ({
        clave: data.clave,
        descripcion: data.descripcion,
    }),
    fromApiOrderColumns,
};
