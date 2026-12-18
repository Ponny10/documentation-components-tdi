import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _GetCatalogColumnsProps,
    _UniqueState,
} from 'models/administracion/catalogos/baseCatalog';

export type _PerfilUsuario = _BaseCatalog & {
    activo: boolean;
    usuariosInternoId: number;
    usuarioId: number;
    apMaterno: string;
    apPaterno: string;
    cedulaProfesional: string;
    clave: string;
    email: string;
    esMedico: boolean;
    matricula: string;
    nombre: string;
    perfil: string;
    perfilFk: number;
    telefono: string;
    turno: string;
    unidad: string;
};

export type _PerfilUsuarioResponse = _BaseCatalogResponse & {
    usuarioId: number;
    usuariosInternoId: number;
    activo: boolean;
    apMaterno: string;
    apPaterno: string;
    cedulaProfesional: string;
    clave: string;
    email: string;
    esMedico: boolean;
    matricula: string;
    nombre: string;
    perfil: string;
    perfilFk: number;
    telefono: string;
    turno: string;
    turnoFk: number;
    unidad: string;
    unidadFk: number;
};

export type _PerfilUsuarioRequest = {
    contraseñaAnterior: string;
    contraseñaNueva: string;
};

export type _PerfilUsuarioState = _UniqueState<_PerfilUsuario> & {
    cerrarModal: boolean;
};

export type ModalPerfilUsuarioProps = {
    isOpenModal: boolean;
    onCloseModal: () => void;
};

export type _FormPerfilUsuarioProps = {
    onClose: () => void;
};

export type _GetPerfilUsuarioColumnsProps = _GetCatalogColumnsProps<_PerfilUsuario>;
