import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Diagnostico = _BaseCatalog & {
    diagnosticoId: number;
};

export type _DiagnosticoResponse = _BaseCatalogResponse & {
    diagnosticoId: number;
};

export type _DiagnosticoRequest = {
    diagnosticoId: number;
    clave: string;
    descripcion: string;
};

export type _DiagnosticoCombo = {
    diagnosticoId: number;
    descripcion: string;
};

export type _DiagnosticoComboResponse = {
    info: _PaginationInfo;
    results: _DiagnosticoCombo[];
};

export type _DiagnosticoComboSearch = {
    page: number;
    pageSize: number;
    busqueda: string;
};

export type _DiagnosticoState = _CatalogState<_Diagnostico> & {
    diagnosticoCombo: _DiagnosticoComboResponse | null;
    diagnosticoComboSearch: _DiagnosticoComboSearch;
};

export type _ModalDiagnostico = _ModalCatalog<_Diagnostico>;

export type _FormDiagnosticoProps = _FormCatalogProps<_Diagnostico>;

export type _GetDiagnosticoColumnsProps = _GetCatalogColumnsProps<_Diagnostico>;
