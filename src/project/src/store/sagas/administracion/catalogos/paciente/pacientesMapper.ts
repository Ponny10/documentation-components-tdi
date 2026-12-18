import type { _Paciente, _PacienteResponse } from 'models/administracion/catalogos/paciente';
import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const pacienteMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_PacienteResponse>): _ResponseApiData<_Paciente> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                ...value,
                fechaCreo: value.fechaCreo,
                fechaModifico: value.fechaModifico,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _Paciente): _Paciente => data,
    fromApiOrderColumns,
};
