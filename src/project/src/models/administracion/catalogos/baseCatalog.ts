import type { useDispatch } from 'react-redux';

// Entidad catálogo base genérica
export type _BaseCatalog = {
    clave?: string;
    descripcion?: string;
    fechaCreo: string;
    fechaModifico: string;
    idUsuarioCreo: number;
    idUsuarioModifico: number;
    usuarioCreo: string;
    usuarioModifico: string;
};

// Entidad catálogo base genérica que responde el API
export type _BaseCatalogResponse = {
    clave?: string;
    descripcion?: string;
    fechaCreo: string;
    fechaModifico: string;
    usuarioCreo: string;
    usuarioCreoFk: number;
    usuarioModifico: string;
    usuarioModificoFk: number;
};

// Estado genérico para cualquier catálogo
export type _CatalogState<T> = {
    response: _ResponseApiData<T>;
    orderColumns: _OrderColumns[];
};
export type _UniqueState<T> = {
    response: T | null;
    loading: boolean;
    orderColumns: _OrderColumns[];
};

// Modal genérico
export type _ModalCatalog<T> = {
    catalog?: T;
    isDelete: boolean;
    isOpenModal: boolean;
    onClosedModal: () => void;
    onDelete: () => void;
};

// Props de formulario genérico
export type _FormCatalogProps<T> = {
    onClose: () => void;
    catalog?: T;
};

export type _OrderColumns = {
    vistaId?: number;
    vistaColumnaId?: number;
    field: string;
    nombre: string;
    usuarioId?: number;
    visible: boolean;
    orden: number;
};

// Columnas genéricas
export type _GetCatalogColumnsProps<T> = {
    dispatch: ReturnType<typeof useDispatch>;
    orderColumns?: _OrderColumns[];
    onDelete: () => void;
    setCatalogSelect: (entity: T) => void;
    showModal: () => void;
};

export type _OrderColumnsResponse = {
    vistaId: number;
    vistaColumnaId: number;
    field: string;
    nombre: string;
    usuarioId: number;
    visible: boolean;
    orden: number;
};

export type _OrderColumnsRequest = {
    vistaId: number;
    vistaColumnaId: number;
    visible: boolean;
    orden: number;
};
