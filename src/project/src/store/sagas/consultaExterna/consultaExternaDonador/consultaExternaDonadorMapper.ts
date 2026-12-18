import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateDdMmYyyy } from 'src/utils/formatDates/dateDdMmYyyy';
import { formatDateTime } from 'src/utils/formatDates';
import type {
    _ConsultaExternaDonador,
    _ConsultaExternaDonadorResponse,
} from 'models/consultaExterna/consultaExternaDonador';

export const consultaExternaDonadorMapper = {
    fromApi: (
        response: _ResponseApiData<_ConsultaExternaDonadorResponse>,
    ): _ResponseApiData<_ConsultaExternaDonador> => ({
        ...response,
        data: {
            ...response.data,
            results: response.data.results.map(
                ({ usuarioCreoFk, usuarioModificoFk, ...donador }) => ({
                    ...donador,
                    idUsuarioCreo: usuarioCreoFk,
                    idUsuarioModifico: usuarioModificoFk,
                    paisId: donador.paisFk,
                    fechaNacimiento: donador.fechaNacimiento
                        ? formatDateDdMmYyyy(donador.fechaNacimiento)
                        : null,
                    fechaDefuncion: donador.fechaDefuncion
                        ? formatDateDdMmYyyy(donador.fechaDefuncion)
                        : null,
                    fechaCreo: formatDateTime(donador.fechaCreo),
                    fechaModifico: formatDateTime(donador.fechaModifico),
                }),
            ),
        },
    }),
    fromApiOrderColumns: baseCatalogMapper.fromApiOrderColumns,
};
