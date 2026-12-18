import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Escolaridad = _BaseCatalog & {
    escolaridadId: number;
};

export type _EscolaridadResponse = _BaseCatalogResponse & {
    escolaridadId: number;
};

export type _EscolaridadRequest = {
    clave: string;
    descripcion: string;
    dias?: number;
};

export type _EscolaridadState = _CatalogState<_Escolaridad> & {
    escolaridadesCombo: _CatalogEntry | null;
};

export type _ModalEscolaridad = _ModalCatalog<_Escolaridad>;

export type _FormEscolaridadProps = _FormCatalogProps<_Escolaridad>;

export type _GetEscolaridadColumnsProps = _GetCatalogColumnsProps<_Escolaridad>;
