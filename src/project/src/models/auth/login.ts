import type { _SidebarItemProps } from 'models/components/sidebar';

export type _RequestLogin = {
    user: string;
    password: string;
};

export type _UsuarioInterno = {
    usuariosInternoId: number;
    usuarioFk: string;
    usuario: _Usuario;
    clave: string;
    contrasena: string;
    perfilFk: number;
    perfil: string;
    turnoFk: number;
    turno: string;
    vigencia: boolean;
    activo: boolean;
    fechaInicial: string | null;
    fechaFinal: string | null;
    usuarioCreoFk: number;
    usuarioCreo: string | null;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string | null;
    fechaModifico: string | null;
};

export type _Usuario = {
    apMaterno: string;
    apPaterno: string;
    nombre: string;
    usuarioId: number;
    matricula: string;
};

export type _UnidadMedica = {
    clave: string;
    descripcion: string;
};

export type _EmpresaLogin = {
    nombreComercial: string;
    image: string;
};

export type _MenuElement = {
    label: string;
    path: string;
    subItems?: _MenuElement[];
    svg: string;
};

export interface _Tokens {
    accessToken: string;
    refreshToken: string;
}

export type _ResponseApiLogin = {
    menus: _SidebarItemProps[];
    minutesOfInactivity: number;
    tokens: _Tokens;
    unidadMedica: _UnidadMedica;
    usuarioInterno: _UsuarioInterno;
};

export type _AuthState = {
    isAuthenticated: boolean;
    isLoading: boolean;
    menus: _SidebarItemProps[];
    minutesOfInactivity: number;
    tokens: _Tokens;
    empresaLogin: _EmpresaLogin;
    unidadMedica: _UnidadMedica;
    user: _UsuarioInterno;
    events: string[];
};
