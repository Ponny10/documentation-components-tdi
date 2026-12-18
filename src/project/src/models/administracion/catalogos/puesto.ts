import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Puesto = _BaseCatalog & {
    puestoId: number;
    nombre: string;
    tecnico: boolean;
};
export type _PuestoResponse = _BaseCatalogResponse & {
    puestoId: number;
    nombre: string;
    tecnico: boolean;
};
export type _PuestoRequest = {
    nombre: string;
    tecnico: boolean;
};
export type _PuestoState = _CatalogState<_Puesto> & {
    puestoCombo: _CatalogEntry | null;
};

export type _ModalPuesto = _ModalCatalog<_Puesto>;

export type _FormPuestoProps = _FormCatalogProps<_Puesto>;

export type _GetPuestoColumnsProps = _GetCatalogColumnsProps<_Puesto>;
