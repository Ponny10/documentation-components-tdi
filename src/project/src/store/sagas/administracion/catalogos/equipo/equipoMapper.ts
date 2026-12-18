import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _EquipoLIS,
    _EquipoLISRequest,
    _EquipoLISResponse,
} from 'models/administracion/catalogos/equipoLIS';
import type { _SchemaEquipo } from 'pages/administracion/catalogos/equipo/schemaEquipo';

const { fromApiOrderColumns } = baseCatalogMapper;

const fromApiItem = (value: _EquipoLISResponse): _EquipoLIS => ({
    ...value,
    fechaCreo: formatDateTime(value.fechaCreo),
    fechaModifico: formatDateTime(value.fechaModifico),
    idUsuarioCreo: value.usuarioCreoFk,
    idUsuarioModifico: value.usuarioModificoFk,
});

export const equipoMapper = {
    fromApiItem,
    fromApi: (data: _ResponseApiData<_EquipoLISResponse>): _ResponseApiData<_EquipoLIS> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map(fromApiItem),
        },
        metadata: data.metadata ?? null,
    }),
    toApi: ({ ManualPdf: _manualPdf, ...data }: _SchemaEquipo): _EquipoLISRequest => ({
        ...data,
        noSerie: '',
        bitDatos: 0,
        bitStop: '',
        handshaking: '',
        parReplace: false,
        paridad: '',
        puerto: '',
        baudRate: 0,
        activo: false,
    }),
    fromApiOrderColumns,
};
