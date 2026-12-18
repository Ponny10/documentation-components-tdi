import type {
    _Encuesta,
    _EncuestaRequest,
    _EncuestaResponse,
} from 'models/administracion/catalogos/encuesta';
import type { _SchemaEncuesta } from 'pages/administracion/catalogos/encuesta/schemaEncuesta';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;
export const encuestaMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_EncuestaResponse>): _ResponseApiData<_Encuesta> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _SchemaEncuesta): _EncuestaRequest => data,
    fromApiOrderColumns,
};
