import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type { _SchemaTipoExtraccion } from 'pages/administracion/catalogos/tipoExtraccion/schemaTipoExtraccion';
import type {
    _TipoExtraccion,
    _TipoExtraccionRequest,
    _TipoExtraccionResponse,
} from 'models/administracion/catalogos/tipoExtraccion';

const { fromApiOrderColumns } = baseCatalogMapper;

export const tipoExtraccionMapper = {
    fromApi: (
        data: _ResponseApiData<_TipoExtraccionResponse>,
    ): _ResponseApiData<_TipoExtraccion> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                tipoExtraccionId: value.tipoExtraccionId,
                clave: value.clave,
                descripcion: value.descripcion,
                serologiaPrevia: value.serologiaPrevia,
                confirmarBolsa: value.confirmarBolsa,
                cantidadAñoMasculino: value.cantidadAñoMasculino,
                cantidadAñoFemenino: value.cantidadAñoFemenino,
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
    toApi: (data: _SchemaTipoExtraccion): _TipoExtraccionRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        serologiaPrevia: data.serologiaPrevia ?? false,
        confirmarBolsa: data.confirmarBolsa ?? false,
        cantidadAñoMasculino: data.cantidadAñoMasculino,
        cantidadAñoFemenino: data.cantidadAñoFemenino,
    }),
    fromApiOrderColumns,
};
