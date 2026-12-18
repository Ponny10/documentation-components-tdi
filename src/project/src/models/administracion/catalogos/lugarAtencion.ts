import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _LugarAtencion = _BaseCatalog & {
    lugarAtencionId: number;
};

export type _LugarAtencionResponse = _BaseCatalogResponse & {
    lugarAtencionId: number;
};

export type _LugarAtencionRequest = {
    clave: string;
    descripcion: string;
};

export type _LugarAtencionState = _CatalogState<_LugarAtencion> & {
    lugarAtentcionCombo: _CatalogEntry | null;
};

export type _ModalLugarAtencion = _ModalCatalog<_LugarAtencion>;

export type _FormLugarAtencionProps = _FormCatalogProps<_LugarAtencion>;

export type _GetLugarAtencionColumnsProps = _GetCatalogColumnsProps<_LugarAtencion>;
