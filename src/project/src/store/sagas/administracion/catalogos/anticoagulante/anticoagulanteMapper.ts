import type {
    _Anticoagulante,
    _AnticoagulanteRequest,
    _AnticoagulanteResponse,
} from 'models/administracion/catalogos/anticoagulante';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const anticoagulanteMapper = {
    fromApi: (
        data: _ResponseApiData<_AnticoagulanteResponse>,
    ): _ResponseApiData<_Anticoagulante> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                anticoagulanteId: value.anticoagulanteId,
                clave: value.clave,
                descripcion: value.descripcion,
                dias: value.dias,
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
    toApi: (data: _SchemaAnticoagulante): _AnticoagulanteRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        dias: data.dias,
    }),
    fromApiOrderColumns,
};
