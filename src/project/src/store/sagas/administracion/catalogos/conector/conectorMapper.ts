import type {
    _Anticoagulante,
    _AnticoagulanteRequest,
    _AnticoagulanteResponse,
} from 'models/administracion/catalogos/anticoagulante';
import type {
    _Conector,
    _ConectorRequest,
    _ConectorResponse,
} from 'models/administracion/catalogos/conector';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _SchemaConector } from 'pages/administracion/catalogos/conector/schemaConector';

import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const conectorMapper = {
    fromApi: (data: _ResponseApiData<_ConectorResponse>): _ResponseApiData<_Conector> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                conectorID: value.conectorID,
                clave: value.clave,
                direccion: value.direccion,
                servicio: value.servicio,
                puerto: value.puerto,
                credenciales: value.credenciales,
                usuario: value.usuario,
                contraseña: value.contraseña,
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
    toApi: (data: _SchemaConector): _ConectorRequest => ({
        clave: data.clave,
        direccion: data.direccion,
        servicio: data.servicio,
        puerto: data.puerto,
        credenciales: data.credenciales ?? false,
        usuario: data.usuario,
        contraseña: data.contraseña,
    }),
    fromApiOrderColumns,
};
