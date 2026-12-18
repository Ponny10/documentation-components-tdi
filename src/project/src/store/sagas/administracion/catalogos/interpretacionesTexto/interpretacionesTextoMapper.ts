import type {
    _InterpretacionesTexto,
    _InterpretacionesTextoRequest,
    _InterpretacionesTextoResponse,
} from 'models/administracion/catalogos/interpretacionesTexto';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesTextoFormOutput } from 'pages/administracion/catalogos/interpretacionesTexto/schemaInterpretacionesTexto';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const interpretacionesTextoMapper = {
    fromApi: (
        data: _ResponseApiData<_InterpretacionesTextoResponse>,
    ): _ResponseApiData<_InterpretacionesTexto> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                interpretacionesTextoId: value.interpretacionesTextoId,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
                reglaInterpretacionFk: value.reglaInterpretacionFk,
                valorTextoReferencia: value.valorTextoReferencia,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _InterpretacionesTextoFormOutput): _InterpretacionesTextoRequest => ({
        reglaInterpretacionFk: data.reglaInterpretacionFk,
        valorTextoReferencia: data.valorTextoReferencia,
    }),
    fromApiOrderColumns,
};
