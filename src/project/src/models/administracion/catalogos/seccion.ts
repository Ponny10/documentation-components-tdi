import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Seccion = _BaseCatalog & {
    seccionId: number;
};

export type _SeccionResponse = _BaseCatalogResponse & {
    seccionId: number;
};

export type _SeccionRequest = {
    clave: string;
    descripcion: string;
};

export type _SeccionState = _CatalogState<_Seccion> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    seccionesCombo: _CatalogEntry | null;
};

export type _ModalSeccion = _ModalCatalog<_Seccion>;

export type _FormSeccionProps = _FormCatalogProps<_Seccion>;

export type _GetSeccionColumnsProps = _GetCatalogColumnsProps<_Seccion>;
