import type { _EstadoResponse } from 'models/administracion/catalogos/estado';
import type { _LocalidadResponse } from 'models/administracion/catalogos/localidad';
import type { _MunicipioResponse } from 'models/administracion/catalogos/municipio';

export type _EstadosRequest = {
    context: string;
    paisFk: number;
};

export type _MunicipiosRequest = {
    context: string;
    estadoFk: number;
};

export type _LocalidadesRequest = {
    context: string;
    municipioFk: number;
};

export type _UbicacionState = {
    paises: _ItemCatalog[];
    estadosByContext: Record<string, _ResponseApiData<_EstadoResponse>>;
    municipiosByContext: Record<string, _ResponseApiData<_MunicipioResponse>>;
    localidadesByContext: Record<string, _ResponseApiData<_LocalidadResponse>>;
};
