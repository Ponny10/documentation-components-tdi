import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from './baseCatalog';

export type _VacacionesUsuarioInterno = _BaseCatalog & {
    vacacionesUsuarioInternoId: number;
    fechaInicial: string;
    fechaFinal: string;
    usuarioInternoFk: number;
    usuarioInterno: string;
};

export type _VacacionesUsuarioInternoResponse = _BaseCatalogResponse & {
    vacacionesUsuarioInternoId: number;
    fechaInicial: string;
    fechaFinal: string;
    usuarioInternoFk: number;
    usuarioInterno: string;
};

export type _VacacionesUsuarioInternoRequest = {
    fechaInicial: Date;
    fechaFinal: Date;
    usuarioInternoFk: number;
};

export type _VacacionesUsuarioInternoState = _CatalogState<_VacacionesUsuarioInterno> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    vacacionesUsuarioInternoCombo: _CatalogEntry | null;
};

export type _ModalVacacionesUsuarioInterno = _ModalCatalog<_VacacionesUsuarioInterno>;

export type _FormVacacionesUsuarioInternoProps = _FormCatalogProps<_VacacionesUsuarioInterno>;

export type _GetVacacionesUsuarioInternoColumnsProps =
    _GetCatalogColumnsProps<_VacacionesUsuarioInterno>;
