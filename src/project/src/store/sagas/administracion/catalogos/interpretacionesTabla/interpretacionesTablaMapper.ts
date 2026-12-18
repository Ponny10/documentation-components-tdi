import type {
    _InterpretacionesTabla,
    _InterpretacionesTablaRequest,
    _InterpretacionesTablaResponse,
} from 'models/administracion/catalogos/interpretacionesTabla';
import type { _OrderColumnsResponse } from 'models/administracion/catalogos/baseCatalog';
import type { _InterpretacionesTablaFormOutput } from 'pages/administracion/catalogos/interpretacionesTabla/schemaInterpretacionesTabla';
import { formatDateTime } from 'src/utils/formatDates';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const interpretacionesTablaMapper = {
    fromApi: (
        data: _ResponseApiData<_InterpretacionesTablaResponse>,
    ): _ResponseApiData<_InterpretacionesTabla> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                interpretacionesTablaId: value.interpretacionesTablaId,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                usuarioCreo: value.usuarioCreo,
                usuarioModifico: value.usuarioModifico,
                reglaInterpretacionFk: value.reglaInterpretacionFk,
                valorTablaReferencia: value.valorTablaReferencia,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: (data: _InterpretacionesTablaFormOutput): _InterpretacionesTablaRequest => ({
        reglaInterpretacionFk: data.reglaInterpretacionFk,
        valorTablaReferencia: data.valorTablaReferencia,
    }),
    fromApiOrderColumns,
};
