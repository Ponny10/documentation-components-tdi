import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Rack = _BaseCatalog & {
    rackId: number;
    tanqueFk: number;
    tanque: string;
    cajonFk: number;
    cajon: string;
    posiciones: _RackPosicion[];
};

export type _RackPosicion = Omit<_BaseCatalog, 'descripcion' | 'clave'> & {
    clave: string;
    rackPosicionId: number;
    rackFk: number;
    rack: string;
};

export type _RackResponse = _BaseCatalogResponse & {
    rackId: number;
    tanqueFk: number;
    tanque: string;
    cajonFk: number;
    cajon: string;
};

export type _RackDataRequest = {
    clave: string;
    tanqueFk: number;
    cajonFk: number;
};

export type _RackRequest = {
    rack: _RackDataRequest;
    posiciones: string[];
};

export type _RackPosicionCreateRequest = {
    clave: string;
    rackFk: number;
};

export type _RackCompleteResponse = {
    rack: _RackResponse;
    posiciones: _RackPosicionResponse[];
};

export type _RackPosicionResponse = _BaseCatalogResponse & {
    rackPosicionId: number;
    rackFk: number;
    rack: string;
};

export type _RackState = _CatalogState<_Rack> & {
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    rackPosiciones: string[];
    saveSucceeded: boolean;
    selectedRack: _Rack | null;
};

export type _GetRackColumnsProps = _GetCatalogColumnsProps<_Rack>;

export type _ModalRack = _ModalCatalog<_Rack>;

export type _FormRackProps = _FormCatalogProps<_Rack>;
