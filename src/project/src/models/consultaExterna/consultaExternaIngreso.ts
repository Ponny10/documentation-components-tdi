import type {
    _CatalogState,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _ConsultaExternaIngresoResponse = {
    ingresoId: number;
    clave: string;
    bolsaId: number | null;
    bolsa: string | null;
    externo: boolean;
    puestoSangrado: boolean;
    donadorFk: number | null;
    donador: string;
    gpoSang: string;
    fraccionado: boolean;
    estatusBolsa: string | null;
    tipoDonacion: string;
    tipoExtraccion: string;
    pacienteFk: number | null;
    paciente: string;
    parentescoFk: number | null;
    parentesco: string;
    motivoRechazoFk: number | null;
    motivoRechazo: string;
    complemento: string | null;
    comentarios: string | null;
    diasRechazo: number | null;
    usuarioCreoFk: number | null;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
    estatusDonacion: string;
    estatusDonador: string;
    hto: string;
    hb: string;
    plt: string;
    leu: string;
    linfo: string;
    colorHexHTO: string;
    colorHexHB: string;
    colorHexPLT: string;
    colorHexLEU: string;
    colorHexLINFO: string;
    bolsaDescartada: boolean;
};

export type _ConsultaExternaIngreso = _ConsultaExternaIngresoResponse & {
    idUsuarioCreo: number | null;
    idUsuarioModifico: number | null;
};

export type _ConsultaExternaIngresoSearchRequest = _RequestParamsSearch & {
    externalUnidadMedicaId: number;
    fechainicio: string;
    fechafin: string | null;
};

export type _ConsultaExternaIngresoState = _CatalogState<_ConsultaExternaIngreso> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalConsultaExternaIngreso = _ModalCatalog<_ConsultaExternaIngreso>;

export type _GetConsultaExternaIngresoColumnsProps =
    _GetCatalogColumnsProps<_ConsultaExternaIngreso>;
