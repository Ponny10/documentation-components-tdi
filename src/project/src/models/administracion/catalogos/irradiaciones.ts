import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Irradiacion = _BaseCatalog & {
    irradiacionId: number;
    numeroDias: number;
};

export type _IrradiacionResponse = _BaseCatalogResponse & {
    irradiacionId: number;
    numeroDias: number;
};

export type _IrradiacionRequest = {
    clave: string;
    descripcion: string;
    numeroDias: number;
};

export type _IrradiacionState = _CatalogState<_Irradiacion> & {
    irradiacionesList: _ItemCatalog[];
};

export type _GetIrradiacionColumnsProps = _GetCatalogColumnsProps<_Irradiacion>;

export type _ModalIrradiacion = _ModalCatalog<_Irradiacion>;

export type _FormIrradiacionProps = _FormCatalogProps<_Irradiacion>;
