import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from '../administracion/catalogos/baseCatalog';
import type { _Fragmentacion } from './fragmentaciones';

export type _Reservacion = _BaseCatalog & {
    reservacionId: number;
    pacienteFk: number;
    paciente: string;
    fechaCaducidad: string;
    estatusReservacionFk: number;
    estatusReservacion: string;
    detalles: _ReservacionDetalles[];
};

export type _ReservacionDetalles = _BaseCatalog & {
    reservacionDetalleId: number;
    reservacionFk: number;
    reservacion: string;
    fragmentacionFk: number;
    bolsaFk: number;
    bolsa: string;
    componenteFk: number;
    componente: string;
    fragmentacion: string;
};

export type _ReservacionResponse = _BaseCatalogResponse & {
    reservacionId: number;
    pacienteFk: number;
    paciente: string;
    fechaCaducidad: string;
    estatusReservacionFk: number;
    estatusReservacion: string;
    detalles: _ReservacionDetalles[];
};

export type _ReservacionRequest = {
    clave?: string;
    pacienteFk: number;
    fechaCaducidad: string;
    estatusReservacionFk?: number;
    detalles: {
        fragmentacionFk: number;
    }[];
};

export type _ReservacionCrear = {
    reservacionId: number;
    unidadMedica: string;
    componente: string;
    estatus: string;
    usuarioAgrego: string;
};

export type _GetCrearReservacionColumnsProps = {
    orderColumns: _OrderColumns[];
    onEdit: (row: Partial<_Fragmentacion>) => void;
    onDelete: (row: Partial<_Fragmentacion>) => void;
};

export type _ReservacionState = _CatalogState<_Reservacion> & {
    loading: {
        search: boolean;
    };
};

export type _ModalReservaciones = _ModalCatalog<_Reservacion>;

export type _FormReservacionesProps = _FormCatalogProps<_Reservacion>;

export type _GetReservacionColumnsProps = _GetCatalogColumnsProps<_Reservacion> & {
    onView: (row: _Reservacion) => void;
};
