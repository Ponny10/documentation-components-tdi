import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from '../administracion/catalogos/baseCatalog';

export type _DevolucionComponente = _BaseCatalog & {
    devolucionComponentesId: number;
    unidadFk: number;
    unidad: string;
    usuarioRecibeFk: number;
    usuarioRecibe: string;
    observaciones: string;
    detalles: {
        usuarioCreoFk: number;
        usuarioCreo: string;
        fechaCreo: string;
        usuarioModificoFk: number;
        usuarioModifico: string;
        devolucionDetalleId: number;
        devolucionFk: number;
        componenteFk: number;
        componente: string;
        fragmentacionFk: number;
        unidad: string;
        claveFragmentacion: string;
        fragmentacion: string;
        motivoDevolucionFk: number;
        motivoDevolucion: string;
        solicitudFk: number;
        transfusionFk: number;
    }[];
};

export type _DevolucionComponenteResponse = _BaseCatalogResponse & {
    devolucionComponentesId: number;
    unidadFk: number;
    unidad: string;
    usuarioRecibeFk: number;
    usuarioRecibe: string;
    observaciones: string;
    detalles: {
        usuarioCreoFk: number;
        usuarioCreo: string;
        fechaCreo: string;
        usuarioModificoFk: number;
        usuarioModifico: string;
        devolucionDetalleId: number;
        devolucionFk: number;
        componenteFk: number;
        componente: string;
        fragmentacionFk: number;
        unidad: string;
        claveFragmentacion: string;
        fragmentacion: string;
        motivoDevolucionFk: number;
        motivoDevolucion: string;
        solicitudFk: number;
        transfusionFk: number;
    }[];
};

export type _DevolucionComponenteRequest = {
    clave: string;
    unidadFk: number;
    usuarioRecibeFk: number;
    observaciones?: string;
    detalles: {
        componenteFk: number;
        fragmentacionFk: number;
        motivoDevolucionFk: number;
        solicitudFk: number;
        transfusionFk: number;
    }[];
};

export type _DevolucionComponentesCreateFragmentacionesRequest = {
    observaciones: string;
    fragmentaciones: {
        fragmentacionId: number;
        devolucionesMotivosFk: number;
    }[];
};

export type _DevolucionComponentesDevolucionesParams = { id: number };

export type _DevolucionComponentesDevolucionesResponse = {
    devolucionComponenteId: number;
    fechaCreacion: string;
    responsable: string;
    responsableFk: number;
    observaciones: string;
    fragmentaciones: _DevolucionComponenteFragmentacion[];
};

export type _CrearDevolucionComponenteColumns = {
    bolsaClave: string;
    componente: string;
    fechaCaducidad: string;
    volumne: number;
};

export type _DevolucionComponenteFragmentacion = {
    fragmentacionId: number;
    bolsaClave: string;
    componenteFk: number;
    componente: string;
    fechaCaducidad: string;
    volumen: number;
    devolucionMotivosFk: number;
    devolucionMotivos: string;
};

export type _FragmentoBolsa = Omit<
    _DevolucionComponenteFragmentacion,
    'devolucionMotivosFk' | 'devolucionMotivos'
>;

export type _DevolucionComponenteState = _CatalogState<_DevolucionComponente> & {
    fragmentosSeleccionados: _DevolucionComponenteFragmentacion[];
    devolucionSeleccionada: _DevolucionComponentesDevolucionesResponse | null;
    loading: {
        search: boolean;
        create: boolean;
        detail: boolean;
    };
};

export type _ModalDevolucionComponente = _ModalCatalog<_DevolucionComponente>;

export type _FormDevolucionComponenteProps = _FormCatalogProps<_DevolucionComponente>;

export type _GetDevolucionComponenteColumnsProps = _GetCatalogColumnsProps<_DevolucionComponente>;

export type _GetCrearDevolucionComponentesColumnsProps = {
    orderColumns: _OrderColumns[];
    onDelete: (row: _DevolucionComponenteFragmentacion) => void;
    isReadOnly?: boolean;
};
