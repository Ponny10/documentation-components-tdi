import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _ResultadoCalidad = _BaseCatalog & {
    resultadoCalidadId: number;
    fecha: string;
    resultado: number | null;
    calidadResultadoFk: number;
};

export type _ResultadoCalidadResponse = _BaseCatalogResponse & {
    resultadoCalidadId: number;
    fecha: string;
    resultado: number | null;
    calidadResultadoFk: number;
};

export type _ResultadoCalidadRequest = {
    fecha: string;
    resultado: number | null;
    calidadResultadoFk: number;
};

export type _ResultadoCalidadState = _CatalogState<_ResultadoCalidad>;
export type _ModalResultadoCalidad = _ModalCatalog<_ResultadoCalidad>;
export type _FormResultadoCalidadProps = _FormCatalogProps<_ResultadoCalidad>;
export type _GetResultadoCalidadColumnsProps = _GetCatalogColumnsProps<_ResultadoCalidad>;
