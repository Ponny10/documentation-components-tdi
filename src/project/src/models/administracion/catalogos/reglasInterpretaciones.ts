import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from './baseCatalog';
import type { _InterpretacionesRango } from './interpretacionesRango';
import type { _InterpretacionesTexto } from './interpretacionesTexto';

export type _ReglasInterpretaciones = _BaseCatalog & {
    reglaInterpretacionesId: number;
    tipoEdadMedidaFk: number;
    tipoEdadMedida: string;
    edadMaxima: number;
    sexoFk: number;
    sexo: string;
    tipoMetodoInterpretacionesFk: number;
    tipoMetodoInterpretaciones: string;
    analitoFk: number;
    analito: string;
};

export type _ReglasInterpretacionesResponse = _BaseCatalogResponse & {
    reglaInterpretacionesId: number;
    tipoEdadMedidaFk: number;
    tipoEdadMedida: string;
    edadMaxima: number;
    sexoFk: number;
    sexo: string;
    tipoMetodoInterpretacionesFk: number;
    tipoMetodoInterpretaciones: string;
    analitoFk: number;
    analito: string;
};

export type _ReglasInterpretacionesRequest = {
    tipoEdadMedidaFk: number;
    edadMaxima: number;
    sexoFk: number;
    tipoMetodoInterpretacionesFk: number;
    analitoFk: number;
};

export type _ReglasInterpretacionesState = _CatalogState<_ReglasInterpretaciones> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    reglasInterpretacionesCombo: _CatalogEntry | null;
};

export type _ModalReglasInterpretaciones = _ModalCatalog<_ReglasInterpretaciones>;

export type _FormReglasInterpretacionesProps = _FormCatalogProps<_ReglasInterpretaciones>;

export type _GetReglasInterpretacionesColumnsProps =
    _GetCatalogColumnsProps<_ReglasInterpretaciones>;

export type _ReglaInterpretacionRow = {
    id: number | string;
    reglaInterpretacionesId?: number;
    tipoMetodoInterpretacionesFk: number;
    tipoEdadMedidaFk: number;
    edadMaxima: number;
    sexoFk: number;
    valorMinimoReferencia?: number | string;
    valorMaximoReferencia?: number | string;
    valorMinimoGrisReferencia?: number | string;
    valorMaximoGrisReferencia?: number | string;
    valorTextoReferencia?: string;
};
