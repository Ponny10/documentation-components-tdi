import type { _BaseCatalogResponse } from 'models/administracion/catalogos/baseCatalog';

export type Notificacion = {
    destinatarioId: number;
    notificacionLogId: number;
    notificacionId: number;
    usuarioFk: number;
    clave: string;
    tipo: string;
    titulo: string;
    mensaje: string;
    leida: boolean;
    fechaLeida: string | null;
    fechaCreo: string;
};

export type _NotificacionLog = {
    notificacionLogId: number;
    notificacionEmitidaFk: number;
    titulo: string;
    mensaje: string;
    tipo: string;
    fechaCreo: string;
    leida: boolean;
};

export type _NotificacionPlantilla = {
    notificacionPlantillaId: number;
    clave: string;
    tipo: string;
    titulo: string;
    mensaje: string | null;
    usuarioDestinoFk: number | null;
    perfilDestinoFk: number | null;
    esProgramada: boolean;
    frecuenciaTipo: string;
    intervaloMinutos: number | null;
    diaSemana: number | null;
    diaMes: number | null;
    mes: number | null;
    hora: string | null;
    fechaInicioProgramada: string | null;
    fechaFinProgramada: string | null;
    ultimaEjecucion: string | null;
    proximaEjecucion: string | null;
    activa: boolean;
};

export type _NotificacionPlantillaResponse = _BaseCatalogResponse & _NotificacionPlantilla;

export type _NotificacionPlantillaRequest = Omit<
    _NotificacionPlantilla,
    | 'notificacionPlantillaId'
    | 'fechaCreo'
    | 'fechaModifico'
    | 'usuarioCreoFk'
    | 'usuarioModificoFk'
    | 'usuarioCreo'
    | 'usuarioModifico'
>;

export type NotificacionesState = {
    notificaciones: _NotificacionLog[];
    noLeidas: number;
};

export type _NotificacionLeerTodasResponse = {
    totalActualizadas: number;
};

export type _NotificacionLeerResponse = _BaseCatalogResponse & {
    activa: boolean;
    id: number;
    leida: boolean;
    notificacion: string;
    notificacionEmitidaFk: number;
    notificacionLogId: number;
    usuario: string;
    usuarioFk: number;
};

export type NotificacionEvent =
    | { type: 'NotificacionRecibida'; data: _NotificacionLog }
    | { type: 'CanalConectado'; data: _NotificacionLog };
