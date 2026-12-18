import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type {
    _AuthState,
    _EmpresaLogin,
    _RequestLogin,
    _ResponseApiLogin,
    _Tokens,
} from 'models/auth/login';

const ALL_EVENTS = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];

const initialState: _AuthState = {
    isAuthenticated: false,
    isLoading: false,
    menus: [],
    tokens: {
        accessToken: '',
        refreshToken: '',
    },
    empresaLogin: {
        image: '',
        nombreComercial: '',
    },
    unidadMedica: {
        clave: '',
        descripcion: '',
    },
    user: {
        usuariosInternoId: 0,
        usuarioFk: '',
        usuario: {
            apMaterno: '',
            apPaterno: '',
            nombre: '',
            usuarioId: 0,
            matricula: '',
        },
        clave: '',
        contrasena: '',
        perfilFk: 0,
        perfil: '',
        turnoFk: 0,
        turno: '',
        vigencia: false,
        activo: false,
        fechaInicial: null,
        fechaFinal: null,
        usuarioCreoFk: 0,
        usuarioCreo: null,
        fechaCreo: '',
        usuarioModificoFk: null,
        usuarioModifico: null,
        fechaModifico: null,
    },
    minutesOfInactivity: 0,
    events: [],
};

export const logSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        signIn: (state: _AuthState, _action: PayloadAction<_RequestLogin>) => {
            state.isLoading = true;
        },
        getEmpresaLogin: () => undefined,
        setEmpresaLogin: (state: _AuthState, action: PayloadAction<_EmpresaLogin>) => {
            state.empresaLogin = action.payload;
        },
        setLogin: (state: _AuthState, action: PayloadAction<_ResponseApiLogin>) => {
            state.isAuthenticated = true;
            state.isLoading = false;
            state.menus = action.payload.menus;
            state.minutesOfInactivity = action.payload.minutesOfInactivity;
            state.tokens = action.payload.tokens;
            state.unidadMedica = action.payload.unidadMedica;
            state.user = action.payload.usuarioInterno;
            state.events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
        },
        setLoginLoading: (state: _AuthState, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        restoreSession: (state: _AuthState) => state,
        signOut: () => { },
        refresAccessToken: (state: _AuthState, action: PayloadAction<_Tokens>) => ({
            ...state,
            tokens: {
                ...state.tokens,
                accessToken: action.payload.accessToken,
            },
        }),
        resetSession: (_state: _AuthState) => ({
            ...initialState,
            isAuthenticated: false,
            menus: [],
        }),
        showInactivityWarning(state) {
            state.events = [];
        },

        continueSession(state) {
            state.events = [...ALL_EVENTS];
        },
    },
});

export const logActions = logSlice.actions;
