import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Configuracion = _BaseCatalog & {
    configuracionId: number;
    valor: string;
    comentarios?: string | null;
};

export type _ConfiguracionResponse = _BaseCatalogResponse & {
    configuracionId: number;
    valor: string;
    comentarios?: string | null;
};

export type _ConfiguracionRequest = {
    valor: string;
};

export type _ConfiguracionState = _CatalogState<_Configuracion>;

export type _ModalConfiguracion = _ModalCatalog<_Configuracion>;

export type _FormConfiguracionProps = _FormCatalogProps<_Configuracion>;

export type _GetConfiguracionColumnsProps = _GetCatalogColumnsProps<_Configuracion>;
