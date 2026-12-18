import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _CuentaAcceso = _BaseCatalog & {
    usuarioId: number;
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    unidadFk: number;
    unidad: string;
    matricula: string;
    delegacional: boolean;
    esExterno: boolean;
    cedulaProfesional: string;
    usuariosInternoId: number;
    clave: string;
    contraseña: string;
    perfilFk: number;
    perfil: string;
    turnoFk: number;
    turno: string;
    vigencia: boolean;
    activo: boolean;
    fechaInicialVigencia: string | null;
    fechaFinalVigencia: string | null;
};

export type _CuentaAccesoResponse = _BaseCatalogResponse & {
    usuarioId: number;
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    unidadFk: number;
    unidad: string;
    matricula: string;
    delegacional: boolean;
    esExterno: boolean;
    cedulaProfesional: string;
    usuariosInternoId: number;
    clave: string;
    contraseña: string;
    perfilFk: number;
    perfil: string;
    turnoFk: number;
    turno: string;
    vigencia: boolean;
    activo: boolean;
    fechaInicialVigencia: string;
    fechaFinalVigencia: string;
};

export type _CuentaAccesoRequest = {
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    unidadFk: number;
    matricula: string;
    delegacional: boolean;
    esExterno: boolean;
    cedulaProfesional: string;
    clave: string;
    contraseña: string;
    perfilFk: number;
    turnoFk: number;
    vigencia: boolean;
    activo: boolean;
    fechaInicialVigencia: string | null;
    fechaFinalVigencia: string | null;
};

export type _CuentaAccesoState = _CatalogState<_CuentaAcceso> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalCuentaAcceso = _ModalCatalog<_CuentaAcceso>;

export type _FormCuentaAccesoProps = _FormCatalogProps<_CuentaAcceso>;

export type _GetCuentaAccesoColumnsProps = _GetCatalogColumnsProps<_CuentaAcceso>;
