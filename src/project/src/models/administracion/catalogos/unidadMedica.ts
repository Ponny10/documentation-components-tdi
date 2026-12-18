import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _UnidadMedica = _BaseCatalog & {
    clavePresupuestal: string;
    conexion?: string;
    delegacion: string;
    delegacionFk: number;
    direccion?: string;
    prei: string;
    sectorPublico: boolean;
    telefono?: string;
    tipoUnidadMedica: string;
    tipoUnidadMedicaFk: number;
    unidadMedicaId: number;
};

export type _UnidadMedicaResponse = _BaseCatalogResponse & {
    clavePresupuestal: string;
    conexion?: string;
    delegacion: string;
    delegacionFk: number;
    direccion?: string;
    prei: string;
    sectorPublico: boolean;
    telefono?: string;
    tipoUnidadMedica: string;
    tipoUnidadMedicaFk: number;
    unidadMedicaId: number;
};

export type _UnidadMedicaRequest = {
    clave: string;
    clavePresupuestal: string;
    conexion: string;
    delegacionFk: number;
    descripcion: string;
    direccion?: string;
    prei: string;
    sectorPublico: boolean;
    telefono?: string;
    tipoUnidadMedicaFk: number;
};

export type _UnidadMedicaState = _CatalogState<_UnidadMedica> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    unidadMedicaCombo: _CatalogEntry | null;
};

export type _ModalUnidadMedica = _ModalCatalog<_UnidadMedica>;

export type _FormUnidadMedicaProps = _FormCatalogProps<_UnidadMedica>;

export type _GetUnidadMedicaColumnsProps = _GetCatalogColumnsProps<_UnidadMedica>;
