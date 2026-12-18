import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Irradiacion,
    _IrradiacionRequest,
    _IrradiacionResponse,
} from 'models/administracion/catalogos/irradiaciones';
import type { _SchemaIrradiacion } from 'pages/administracion/catalogos/irradiaciones/schemaIrradiacion';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

export const irradiacionMapper = {
    fromApi: (data: _ResponseApiData<_IrradiacionResponse>): _ResponseApiData<_Irradiacion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                irradiacionId: value.irradiacionId,
                clave: value.clave,
                descripcion: value.descripcion,
                numeroDias: value.numeroDias,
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
    toApi: (data: _SchemaIrradiacion): _IrradiacionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        numeroDias: data.numeroDias,
    }),
    fromApiOrderColumns: (data: _OrderColumnsResponse[]) =>
        baseCatalogMapper.fromApiOrderColumns(data),
};
