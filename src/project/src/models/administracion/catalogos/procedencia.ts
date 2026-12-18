import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Procedencia = _BaseCatalog & {
    procedenciaId: number;
};
export type _ProcedenciaResponse = _BaseCatalogResponse & {
    procedenciaId: number;
};

export type _ProcedenciaRequest = {
    clave: string;
    descripcion: string;
};
export type _ProcedenciaState = _CatalogState<_Procedencia> & {
    procedenciaCombo: _CatalogEntry | null;
};

export type _ModalProcedencia = _ModalCatalog<_Procedencia>;

export type _FormProcedenciaProps = _FormCatalogProps<_Procedencia>;

export type _GetProcedenciaColumnsProps = _GetCatalogColumnsProps<_Procedencia>;
