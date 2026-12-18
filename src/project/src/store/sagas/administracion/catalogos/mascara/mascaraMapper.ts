import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type {
    _Mascara,
    _MascaraDetalleRequest,
    _MascaraRequest,
    _MascaraResponse,
} from 'models/administracion/catalogos/mascara';
import type { _SchemaMascara } from 'pages/administracion/catalogos/mascara/schemaMascara';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const mascaraMapper = {
    fromApi: (data: _ResponseApiData<_MascaraResponse>): _ResponseApiData<_Mascara> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                mascaraId: value.mascaraId,
                clave: value.clave,
                descripcion: value.descripcion,
                longitud: value.longitud,
                mascaraDetalles:
                    value.mascaraDetalles?.map((detail) => ({
                        mascaraDetalleId: detail.mascaraDetalleId,
                        orden: detail.orden,
                        mascaraFk: detail.mascaraFk,
                        controlMascaraFk: detail.controlMascaraFk,
                        controlMascara: detail.controlMascara,
                    })) ?? [],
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
    toApi: (data: _SchemaMascara): _MascaraRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        longitud: data.longitud,
    }),
    toApiDetalles: (data: _Mascara['mascaraDetalles']): _MascaraDetalleRequest[] =>
        (data ?? []).map((value, index) => ({
            orden: index + 1,
            mascaraFk: value.mascaraFk?.toString(),
            controlMascaraFk: Number(value.controlMascaraFk),
        })),
    fromApiOrderColumns: (data: _OrderColumnsResponse[]) => fromApiOrderColumns(data),
};
