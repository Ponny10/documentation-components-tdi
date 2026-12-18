import type {
    _VacacionesUsuarioInterno,
    _VacacionesUsuarioInternoRequest,
    _VacacionesUsuarioInternoResponse,
} from 'models/administracion/catalogos/vacacionesUsuarioInterno';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { VacacionesUsuarioInternoFormOutput } from 'pages/administracion/catalogos/vacacionesUsuarioInterno/schemaVacacionesUsuarioInterno';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const vacacionesUsuarioInternoMapper = {
    fromApi: (
        data: _ResponseApiData<_VacacionesUsuarioInternoResponse>,
    ): _ResponseApiData<_VacacionesUsuarioInterno> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                vacacionesUsuarioInternoId: value.vacacionesUsuarioInternoId,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
                fechaInicial: value.fechaInicial,
                fechaFinal: value.fechaFinal,
                usuarioInternoFk: value.usuarioInternoFk,
                usuarioInterno: value.usuarioInterno,
            })),
        },
        metadata: {
            vista: {
                id: data.metadata.vista.id,
                nombre: data.metadata.vista.nombre,
            },
        },
    }),
    toApi: (data: VacacionesUsuarioInternoFormOutput): _VacacionesUsuarioInternoRequest => ({
        fechaInicial: data.fechaInicial,
        fechaFinal: data.fechaFinal,
        usuarioInternoFk: data.usuarioInternoFk,
    }),
    fromApiOrderColumns,
};
