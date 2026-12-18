import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';
import type { _Option } from 'models/components/select';

export type _Control = _BaseCatalog & {
    controlId: number;
    descripcion: string;
    lote: string;
    marca: string;
    fechaCaducidad: string;
};

export type _ControlResponse = _BaseCatalogResponse & {
    controlId: number;
    descripcion: string;
    lote: string;
    marca: string;
    fechaCaducidad: string;
};

export type _ControlRequest = {
    descripcion: string;
    lote: string;
    marca: string;
    fechaCaducidad: string;
};

export type _ControlState = _CatalogState<_Control> & {
    combo: _Option[];
};
export type _ModalControl = _ModalCatalog<_Control>;
export type _FormControlProps = _FormCatalogProps<_Control>;
export type _GetControlColumnsProps = _GetCatalogColumnsProps<_Control>;
