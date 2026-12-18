import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Control,
    _ControlRequest,
    _ControlResponse,
} from 'models/administracion/catalogos/control';
import type { _SchemaControl } from 'pages/controlDeCalidad/controles/schemaControl';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const controlMapper = {
    fromApi: (data: _ResponseApiData<_ControlResponse>): _ResponseApiData<_Control> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                controlId: value.controlId,
                descripcion: value.descripcion,
                lote: value.lote,
                marca: value.marca,
                fechaCaducidad: value.fechaCaducidad,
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
    toApi: (data: _SchemaControl): _ControlRequest => ({
        descripcion: data.descripcion,
        lote: data.lote,
        marca: data.marca,
        fechaCaducidad: data.fechaCaducidad,
    }),
    fromApiOrderColumns,
};
