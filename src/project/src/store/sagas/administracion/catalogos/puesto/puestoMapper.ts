import type {
    _Puesto,
    _PuestoRequest,
    _PuestoResponse,
} from 'models/administracion/catalogos/puesto';
import type { _SchemaPuesto } from 'pages/administracion/catalogos/puesto/schemaPuesto';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const puestoMapper = {
    fromApi: (data: _ResponseApiData<_PuestoResponse>): _ResponseApiData<_Puesto> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                puestoId: value.puestoId,
                nombre: value.nombre,
                tecnico: value.tecnico,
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
    toApi: (data: _SchemaPuesto): _PuestoRequest => ({
        nombre: data.nombre,
        tecnico: Boolean(data.tecnico),
    }),
    fromApiOrderColumns,
};
