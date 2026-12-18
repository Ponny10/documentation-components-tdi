import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _ControlCodigo = _BaseCatalog & {
    codigoId: number;
    controlFk: number;
    calidadResultadoId: number;
    codigo: string;
    descripcion: string;
    media: number;
    desviacion: number;
};

export type _ControlCodigoResponse = _BaseCatalogResponse & {
    codigoId: number;
    controlFk: number;
    calidadResultadoId: number;
    codigo: string;
    descripcion: string;
    media: number;
    desviacion: number;
};

export type _ControlCodigoRequest = {
    controlFk: number;
    codigo: string;
    descripcion: string;
    media: number;
    desviacion: number;
};

export type _ControlCodigoState = _CatalogState<_ControlCodigo>;
export type _ModalControlCodigo = _ModalCatalog<_ControlCodigo>;
export type _FormControlCodigoProps = _FormCatalogProps<_ControlCodigo>;
export type _GetControlCodigoColumnsProps = _GetCatalogColumnsProps<_ControlCodigo>;
