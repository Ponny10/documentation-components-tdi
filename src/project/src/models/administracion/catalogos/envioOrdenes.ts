import type {
    _OrdenesMultiples,
    _TablaOrdenesMultiplesState,
} from 'models/laboratorio/ordenesMultiples';
import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumnsResponse,
} from './baseCatalog';
import type { _WarningContainer } from 'models/general';

export type _EnvioOrdenes = _BaseCatalog & {
    envioOrdenesId: number;
    unidadFk: number;
    unidad: string;
};

export type _EnvioOrdenesResponse = _BaseCatalogResponse & {
    envioOrdenesId: number;
    unidadFk: number;
    unidad: string;
};

export type _EnvioOrdenesRequest = {
    clave: string;
    unidadFk: number;
};

export type _RequestOrdenesMultiplesEnvios = _PageParamsBase & {
    folio: string;
    unidadMedicaId: number;
    tipoOrdenId: number;
    estudioId: number;
    paciente: string;
    fechaCreoInicio: string | null;
    fechaCreoFin: string | null;
};

export interface _CreateAndSendOrdenResponse {
    ordenesInsertadas: string[];
    ordenesExistentes: string[];
    ordenesEstudioInsertadas: number[];
    ordenesEstudioExistentes: number[];
    errores: string[];
    warning: _WarningContainer | null;
}

export type _EnvioOrdenesSelection = { id: number; ordenFk: number };

export type _EnvioOrdenesState = _TablaOrdenesMultiplesState<_EnvioOrdenesSelection> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    envioOrdenesCombo: _CatalogEntry | null;
    responseDetalles: _ResponseApiData<_OrdenesMultiples>;
    responseEnvios: _ResponseApiData<_EnvioOrdenes>;
    orderColumnsOrdenes: _OrderColumnsResponse[];
    showPrintTagsModal: boolean;
    filters: _RequestOrdenesMultiplesEnvios;
};

export type _ModalEnvioOrdenes = _ModalCatalog<_EnvioOrdenes> & {
    isSendModal?: boolean;
    onSend?: () => void;
};

export type _FormEnvioOrdenesProps = _FormCatalogProps<_EnvioOrdenes>;

export type _GetEnvioOrdenesColumnsProps = _GetCatalogColumnsProps<_EnvioOrdenes>;
