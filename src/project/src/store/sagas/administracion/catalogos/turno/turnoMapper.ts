import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';
import { formatDateTime } from 'src/utils/formatDates';
import { formatTimeToString } from 'src/utils/formatDates/formatTimeToString';
import type { _SchemaTurno } from 'pages/administracion/catalogos/turno/schemaTurno';
import type { _Turno, _TurnoRequest, _TurnoResponse } from 'models/administracion/catalogos/turno';

const { fromApiOrderColumns } = baseCatalogMapper;

export const turnoMapper = {
    fromApi: (data: _ResponseApiData<_TurnoResponse>): _ResponseApiData<_Turno> => ({
        data: {
            info: data.data.info,
            results: data.data.results.map((value) => ({
                turnoId: value.turnoId,
                clave: value.clave,
                descripcion: value.descripcion,
                horaInicio: value.horaInicio,
                horaFinal: value.horaFinal,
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
    toApi: (data: _SchemaTurno): _TurnoRequest => ({
        clave: data.clave,
        descripcion: data.descripcion,
        horaInicio: data.horaInicio ? formatTimeToString(data.horaInicio) : null,
        horaFinal: data.horaFinal ? formatTimeToString(data.horaFinal) : null,
    }),
    fromApiOrderColumns,
};
