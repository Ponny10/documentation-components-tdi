import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _MotivoSalida = _BaseCatalog & {
    motivoSalidaId: number;
    motivoRechazoFk: number;
    rechazarIngreso?: boolean;
};

export type _MotivoSalidaResponse = _BaseCatalogResponse & {
    motivoSalidaId: number;
    motivoRechazoFk: number;
    rechazarIngreso?: boolean;
};

export type _MotivoSalidaRequest = {
    clave: string;
    descripcion: string;
    rechazarIngreso?: boolean;
    motivoRechazoFk?: number | null;
};

export type _MotivoSalidaState = _CatalogState<_MotivoSalida> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalMotivoSalida = _ModalCatalog<_MotivoSalida>;

export type _FormMotivoSalidaProps = _FormCatalogProps<_MotivoSalida>;

export type _GetMotivoSalidaColumnsProps = _GetCatalogColumnsProps<_MotivoSalida>;
