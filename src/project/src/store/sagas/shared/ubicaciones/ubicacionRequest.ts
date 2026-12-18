import type { _EstadoResponse } from 'models/administracion/catalogos/estado';
import type { _LocalidadResponse } from 'models/administracion/catalogos/localidad';
import type { _MunicipioResponse } from 'models/administracion/catalogos/municipio';
import { requestApi } from 'src/utils/requestAPI';

export const ubicacionRequest = {
    getPaises: async (): Promise<_ResponseApi<_ItemCatalog[]>> =>
        requestApi({
            method: 'GET',
            target: 'api/Pais/Combo',
        }),

    getEstados: async (paisFk: number): Promise<_ResponseApi<_ResponseApiData<_EstadoResponse>>> =>
        requestApi({
            method: 'GET',
            target: `api/Estado/Search/Pais/${paisFk}`,
        }),

    getMunicipios: async (
        estadoFk: number,
    ): Promise<_ResponseApi<_ResponseApiData<_MunicipioResponse>>> =>
        requestApi({
            method: 'GET',
            target: `api/Municipio/Search/Estado/${estadoFk}`,
        }),

    getLocalidades: async (
        municipioFk: number,
    ): Promise<_ResponseApi<_ResponseApiData<_LocalidadResponse>>> =>
        requestApi({
            method: 'GET',
            target: `api/Localidad/Search/Municipio/${municipioFk}`,
        }),
};
