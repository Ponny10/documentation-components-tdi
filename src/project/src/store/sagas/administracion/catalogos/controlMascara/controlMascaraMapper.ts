import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _ControlMascara,
    _ControlMascaraRequest,
    _ControlMascaraResponse,
} from 'models/administracion/catalogos/controlMascara';
import type { _SchemaAnticoagulante } from 'pages/administracion/catalogos/anticoagulante/schemaAnticoagulante';
import type { _SchemaControlMascara } from 'pages/administracion/catalogos/controlMascara/schemaControlMascara';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const controlMascaraMapper = {
    fromApi: (
        data: _ResponseApiData<_ControlMascaraResponse>,
    ): _ResponseApiData<_ControlMascara> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                controlMascaraId: value.controlMascaraId,
                valor: value.valor,
                clave: value.clave,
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
    toApi: (data: _SchemaControlMascara): _ControlMascaraRequest => ({
        clave: data.clave,
        valor: data.valor,
    }),
    fromApiOrderColumns,
};
