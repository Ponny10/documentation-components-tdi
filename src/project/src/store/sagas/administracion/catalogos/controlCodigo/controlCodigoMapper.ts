import type {
    _ControlCodigo,
    _ControlCodigoRequest,
    _ControlCodigoResponse,
} from 'models/administracion/catalogos/controlCodigo';
import type { _SchemaControlCodigo } from 'pages/controlDeCalidad/controles/schemaControlCodigo';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const controlCodigoMapper = {
    fromApi: (
        data: _ResponseApiData<_ControlCodigoResponse>,
    ): _ResponseApiData<_ControlCodigo> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                codigoId: value.codigoId,
                controlFk: value.controlFk,
                calidadResultadoId: value.calidadResultadoId,
                codigo: value.codigo,
                descripcion: value.descripcion,
                media: Number(value.media),
                desviacion: Number(value.desviacion),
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
    toApi: (data: _SchemaControlCodigo): _ControlCodigoRequest => ({
        controlFk: data.controlFk,
        codigo: data.codigo,
        descripcion: data.descripcion,
        media: Number(data.media),
        desviacion: Number(data.desviacion),
    }),
    fromApiOrderColumns,
};
