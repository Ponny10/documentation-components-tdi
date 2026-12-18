import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { _EstadoResponse } from 'models/administracion/catalogos/estado';
import type { _LocalidadResponse } from 'models/administracion/catalogos/localidad';
import type { _MunicipioResponse } from 'models/administracion/catalogos/municipio';
import type {
    _EstadosRequest,
    _LocalidadesRequest,
    _MunicipiosRequest,
    _UbicacionState,
} from 'models/general/ubicacion';

const initialState: _UbicacionState = {
    paises: [],
    estadosByContext: {},
    municipiosByContext: {},
    localidadesByContext: {},
};

export const ubicacionSlice = createSlice({
    name: 'ubicacion',
    initialState,
    reducers: {
        getPaises: () => undefined,
        setPaises: (state, action: PayloadAction<_ItemCatalog[]>) => {
            state.paises = action.payload;
        },
        getEstados: (_state, _action: PayloadAction<_EstadosRequest>) => undefined,
        setEstados: (
            state,
            action: PayloadAction<{ context: string; data: _ResponseApiData<_EstadoResponse> }>,
        ) => {
            state.estadosByContext[action.payload.context] = action.payload.data;
        },
        getMunicipios: (_state, _action: PayloadAction<_MunicipiosRequest>) => undefined,
        setMunicipios: (
            state,
            action: PayloadAction<{ context: string; data: _ResponseApiData<_MunicipioResponse> }>,
        ) => {
            state.municipiosByContext[action.payload.context] = action.payload.data;
        },
        getLocalidades: (_state, _action: PayloadAction<_LocalidadesRequest>) => undefined,
        setLocalidades: (
            state,
            action: PayloadAction<{ context: string; data: _ResponseApiData<_LocalidadResponse> }>,
        ) => {
            state.localidadesByContext[action.payload.context] = action.payload.data;
        },
        resetUbicacionContext: (state, action: PayloadAction<string>) => {
            delete state.estadosByContext[action.payload];
            delete state.municipiosByContext[action.payload];
            delete state.localidadesByContext[action.payload];
        },
    },
});

export const ubicacionActions = ubicacionSlice.actions;
