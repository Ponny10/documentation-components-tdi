import type {
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';
import type { _NotificacionPlantilla } from 'models/general/notificacion';

export type _NotificacionResponse = {
    notificacionId: number;
    notificacionEmitidaId: number;
    notificacionPlantillaFk: number;
    clave: string;
    tipo: string;
    titulo: string;
    mensaje: string;
    usuarioDestinoFk: number | null;
    perfilDestinoFk: number | null;
    activa: boolean;
    usuarioCreoFk: number;
    usuarioCreo: string | null;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string | null;
    fechaModifico: string;
};

export type _Notificacion = Omit<_NotificacionResponse, 'usuarioCreoFk' | 'usuarioModificoFk'> & {
    idUsuarioCreo: number;
    idUsuarioModifico: number | null;
};

export type _NotificacionRequest = {
    clave: string;
    tipo: string;
    titulo: string;
    mensaje: string;
    notificacionPlantillaFk: number;
    usuarioDestinoFk: number;
    perfilDestinoFk: number;
    activa: boolean;
};

export type _NotificacionesState = _CatalogState<_NotificacionPlantilla>;

export type _ModalNotificacion = _ModalCatalog<_NotificacionPlantilla>;

export type _FormNotificacionProps = _FormCatalogProps<_NotificacionPlantilla>;

export type _GetNotificacionColumnsProps = _GetCatalogColumnsProps<_NotificacionPlantilla>;
