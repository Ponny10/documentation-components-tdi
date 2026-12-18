import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _ConexionUnidadMedica = _BaseCatalog & {
    conexionUnidadMedicaId: number;
    unidadMedicaFk: number;
    unidadMedica: string;
    url: string;
};

export type _ConexionUnidadMedicaResponse = _BaseCatalog & {
    conexionUnidadMedicaId: number;
    unidadMedicaFk: number;
    unidadMedica: string;
    url: string;
};

export type _ConexionUnidadMedicaRequest = {
    unidadMedicaFk: number;
    url: string;
};

export type _ConexionUnidadMedicaState = _CatalogState<_ConexionUnidadMedica> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    conexionUnidadMedicaCombo: _CatalogEntry | null;
};

export type _ModalConexionUnidadMedicaProps = _ModalCatalog<_ConexionUnidadMedica>;

export type _FormConexionUnidadMedicaProps = _FormCatalogProps<_ConexionUnidadMedica>;

export type _GetConexionUnidadMedicaColumnsProps = _GetCatalogColumnsProps<_ConexionUnidadMedica>;
