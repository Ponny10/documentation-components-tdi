import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _ConsultaExternaPaciente,
    _ConsultaExternaPacienteResponse,
} from 'models/consultaExterna/consultaExternaPaciente';

const { fromApiOrderColumns } = baseCatalogMapper;

export const consultaExternaPacienteMapper = {
    fromApi: (
        data: _ResponseApiData<_ConsultaExternaPacienteResponse>,
    ): _ResponseApiData<_ConsultaExternaPaciente> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                ...value,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
                fechaCreo: formatDateTime(value.fechaCreo),
                fechaModifico: formatDateTime(value.fechaModifico),
                fechaNacimiento: value.fechaNacimiento
                    ? formatDateDdMmYyyy(value.fechaNacimiento)
                    : null,
            })),
        },
        metadata: data.metadata ?? null,
    }),
    fromApiOrderColumns,
};
