import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';
import type { _ReglaInterpretacionRow } from './reglasInterpretaciones';

export type _Analito = _BaseCatalog & {
    activo?: boolean;
    analitosId: number;
    cantidadDecimal?: number;
    claveCPIM?: string;
    claveLOINC?: string;
    estudio: string;
    estudioFk: number;
    grupoResultadoReferencias: string;
    grupoResultadoReferenciasFk?: number;
    noVersion?: number;
    tipoDato: string;
    tipoDatoFk: number;
    tipoProcesamiento: string;
    tipoProcesamientoFk: number;
    unidadMedida: string;
    unidadMedidaFk: number;
};

type _AnalitoBase = {
    activo?: boolean;
    analitosId: number | string;
    cantidadDecimal?: number;
    clave: string;
    claveCPIM?: string;
    claveLOINC?: string;
    descripcion: string;
    estudio?: string;
    estudioFk?: number;
    grupoResultadoReferencias?: string;
    grupoResultadoReferenciasFk?: number;
    noVersion?: number;
    tipoDato?: string;
    tipoDatoFk: number;
    tipoProcesamiento?: string;
    tipoProcesamientoFk: number;
    unidadMedida?: string;
    unidadMedidaFk: number;
};

export type _AnalitoByIdForEstudio = _AnalitoBase & {
    reglas: _ReglaInterpretacionRow[];
    analitosId: number | string;
};

export type _AnalitoServerFields = {
    estudio: string;
    grupoResultadoReferencias: string;
    tipoDato: string;
    tipoProcesamiento: string;
    unidadMedida: string;
};

export type _AnalitoResponse = _BaseCatalogResponse & {
    activo: boolean;
    analitosId: number;
    cantidadDecimal: number;
    claveCPIM?: string;
    claveLOINC?: string;
    estudio: string;
    estudioFk: number;
    grupoResultadoReferencias: string;
    grupoResultadoReferenciasFk?: number;
    noVersion: number;
    tipoDato: string;
    tipoDatoFk: number;
    tipoProcesamiento: string;
    tipoProcesamientoFk: number;
    unidadMedida: string;
    unidadMedidaFk: number;
};

export type _AnalitoRequest = {
    activo?: boolean;
    cantidadDecimal?: number | null;
    clave: string;
    claveCPIM?: string;
    claveLOINC?: string;
    descripcion: string;
    estudioFk?: number;
    grupoResultadoReferenciasFk?: number | null;
    noVersion?: number | null;
    tipoDatoFk?: number;
    tipoProcesamientoFk?: number;
    unidadMedidaFk?: number;
};

export type _AnalitoState = _CatalogState<_Analito> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    analitoCombo: _CatalogEntry | null;
};

export type _ModalAnalito = _ModalCatalog<_Analito> & {
    showReglasInterpretacionesTable?: boolean;
};

export type _FormAnalitoProps = _FormCatalogProps<_Analito> & {
    showReglasInterpretacionesTable?: boolean;
};

export type _GetAnalitoColumnsProps = _GetCatalogColumnsProps<_Analito>;
