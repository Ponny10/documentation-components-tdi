import type {
    _InterpretacionesRango,
    _InterpretacionesRangoRequest,
    _InterpretacionesRangoResponse,
} from 'models/administracion/catalogos/interpretacionesRango';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesRangoFormOutput } from 'pages/administracion/catalogos/interpretacionesRango/schemaInterpretacionesRango';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const interpretacionesRangoMapper = {
    fromApi: (
        data: _ResponseApiData<_InterpretacionesRangoResponse>,
    ): _ResponseApiData<_InterpretacionesRango> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                interpretacionesRangoId: value.interpretacionesRangoId,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
                reglaInterpretacionFk: value.reglaInterpretacionFk,
                valorMinimoReferencia: value.valorMinimoReferencia,
                valorMaximoReferencia: value.valorMaximoReferencia,
                valorMinimoGrisReferencia: value.valorMinimoGrisReferencia,
                valorMaximoGrisReferencia: value.valorMaximoGrisReferencia,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _InterpretacionesRangoFormOutput): _InterpretacionesRangoRequest => ({
        reglaInterpretacionFk: data.reglaInterpretacionFk,
        valorMinimoReferencia: data.valorMinimoReferencia,
        valorMaximoReferencia: data.valorMaximoReferencia,
        valorMinimoGrisReferencia: data.valorMinimoGrisReferencia,
        valorMaximoGrisReferencia: data.valorMaximoGrisReferencia,
    }),
    fromApiOrderColumns,
};
