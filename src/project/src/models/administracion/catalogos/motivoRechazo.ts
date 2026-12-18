import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _MotivoRechazo = _BaseCatalog & {
    diasRechazo?: number;
    motivoRechazoId: number;
    tipoRechazo: string;
    tipoRechazoFk: number;
};

export type _MotivoRechazoResponse = _BaseCatalogResponse & {
    diasRechazo: number;
    motivoRechazoId: number;
    tipoRechazo: string;
    tipoRechazoFk: number;
};

export type _MotivoRechazoRequest = {
    clave: string;
    descripcion: string;
    diasRechazo: number;
    tipoRechazoFk: number;
};

export type _MotivoRechazoState = _CatalogState<_MotivoRechazo> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    motivosRechazoCombo: _CatalogEntry | null;
};

export type _ModalMotivoRechazo = _ModalCatalog<_MotivoRechazo>;

export type _FormMotivoRechazoProps = _FormCatalogProps<_MotivoRechazo>;

export type _GetMotivoRechazoColumnsProps = _GetCatalogColumnsProps<_MotivoRechazo>;
