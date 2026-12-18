import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Medida = _BaseCatalog & {
    activo?: boolean;
    medidaId: number;
    obligatoria?: boolean;
    orden?: number;
    sexoFk?: number;
    tipoDatoFk: number;
    unidadMedidaFk?: number;
};

export type _MedidaResponse = _BaseCatalogResponse & {
    activo?: boolean;
    medidaId: number;
    obligatoria?: boolean;
    orden?: number;
    sexoFk?: number;
    tipoDatoFk: number;
    unidadMedidaFk?: number;
};

export type _MedidaRequest = {
    activo?: boolean;
    clave: string;
    descripcion: string;
    obligatoria?: boolean;
    orden?: number;
    sexoFk?: number | null;
    tipoDatoFk: number;
    unidadMedidaFk?: number;
};

export type _MedidaState = _CatalogState<_Medida> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalMedida = _ModalCatalog<_Medida>;

export type _FormMedidaProps = _FormCatalogProps<_Medida>;

export type _GetMedidaColumnsProps = _GetCatalogColumnsProps<_Medida>;
