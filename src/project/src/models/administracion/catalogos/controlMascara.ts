import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _ControlMascara = _BaseCatalog & {
    controlMascaraId: number;
    valor: string;
};

export type _ControlMascaraResponse = _BaseCatalogResponse & {
    controlMascaraId: number;
    valor: string;
};

export type _ControlMascaraRequest = {
    clave: string;
    valor: string;
};
export type _ControlMascaraState = _CatalogState<_ControlMascara>;

export type _ModalControlMascara = _ModalCatalog<_ControlMascara>;

export type _FormControlMascaraProps = _FormCatalogProps<_ControlMascara>;

export type _GetControlMascaraColumnsProps = _GetCatalogColumnsProps<_ControlMascara>;
