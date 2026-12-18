import type { _Donador, _DonadorResponse } from 'models/administracion/catalogos/donador';

import { baseCatalogMapper } from 'src/utils/mappers/baseCatalogs';

const { fromApiOrderColumns } = baseCatalogMapper;

export const donadorMapper = {
    fromApi: ({
        data,
        metadata,
    }: _ResponseApiData<_DonadorResponse>): _ResponseApiData<_Donador> => ({
        data: {
            info: data.info,
            results: data.results.map((value) => ({
                ...value,
                grupoRhfk: value.grupoRhFk,
                fechaCreo: value.fechaCreo,
                fechaModifico: value.fechaModifico,
                idUsuarioCreo: value.usuarioCreoFk,
                idUsuarioModifico: value.usuarioModificoFk,
            })),
        },
        metadata: metadata ?? null,
    }),
    toApi: (data: _Donador): _Donador => data,
    fromApiOrderColumns,
};
