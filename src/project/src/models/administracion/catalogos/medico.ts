import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Medico = _BaseCatalog & {
    medicoId: number;
    matricula: string;
    cedula: string;
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    especialidadFk: number;
    puestoFk: number;
};

export type _MedicoResponse = _BaseCatalogResponse & {
    medicoId: number;
    matricula: string;
    cedula: string;
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    especialidadFk: number;
    puestoFk: number;
};

export type _MedicoRequest = {
    matricula: string;
    cedula: string;
    nombre: string;
    apPaterno: string;
    apMaterno?: string;
    especialidadFk: number;
    puestoFk?: number | null;
};

export type _MedicoState = _CatalogState<_Medico> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    medicoCombo: _CatalogEntry | null;
};

export type _ModalMedico = _ModalCatalog<_Medico>;

export type _FormMedicoProps = _FormCatalogProps<_Medico>;

export type _GetMedicoColumnsProps = _GetCatalogColumnsProps<_Medico>;
