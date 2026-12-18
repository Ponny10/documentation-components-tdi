import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _ConfiguracionToken = _BaseCatalog & {
    tokenConfigId: number;
    minutosExpiracionAccessToken: number;
    diasExpiracionRefreshToken: number;
    maximoUsosRefreshToken: number;
    minutosInactividadPermitida: number;
};

export type _ConfiguracionTokenResponse = _BaseCatalogResponse & {
    tokenConfigId: number;
    minutosExpiracionAcessToken: number;
    diasExpiracionRereshToken: number;
    maximoUsosRefreshToken: number;
    minutosInactividadPermitida: number;
};

export type _ConfiguracionTokenRequest = {
    minutosExpiracionAccessToken: number;
    diasExpiracionRefreshToken: number;
    maximoUsosRefreshToken: number;
    minutosInactividadPermitida: number;
};

export type _ConfiguracionTokenState = _CatalogState<_ConfiguracionToken>;

export type _ModalConfiguracionToken = _ModalCatalog<_ConfiguracionToken>;

export type _FormConfiguracionTokenProps = _FormCatalogProps<_ConfiguracionToken>;

export type _GetConfiguracionTokenProps = _GetCatalogColumnsProps<_ConfiguracionToken>;
