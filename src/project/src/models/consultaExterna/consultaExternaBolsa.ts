import type {
    _CatalogState,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _ConsultaExternaBolsaResponse = {
    bolsaId: number;
    clave: string;
    ingresoClave: string;
    ordenClave: string | null;
    estatus: number;
    doblePuncion: boolean;
    motivoSalidaFk: number | null;
    motivoSalida: string;
    puestoFk: number | null;
    puesto: string;
    anticoagulanteFk: number | null;
    anticoagulante: string;
    eventoAdversoFk: number | null;
    eventoAdverso: string;
    tipoBolsaFk: number | null;
    tipoBolsa: string;
    usuarioFk: number | null;
    usuario: string;
    fechaInicio: string;
    fechaFin: string | null;
    brazo: number | null;
    inspeccion: number | null;
    tolerancia: number | null;
    dificultad: boolean | null;
    comentarios: string | null;
    rechazoComplemento: string | null;
    fechaEfectiva: string | null;
    fechaProcesamiento: string | null;
    volumenFinal: number | null;
    check: boolean | null;
    combinada: boolean;
    ingresoFk: number | null;
    ingreso: string;
    usuarioCreoFk: number | null;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _ConsultaExternaBolsa = _ConsultaExternaBolsaResponse & {
    idUsuarioCreo: number | null;
    idUsuarioModifico: number | null;
};

export type _ConsultaExternaBolsaSearchRequest = _RequestParamsSearch & {
    externalUnidadMedicaId: number;
};

export type _ConsultaExternaBolsaState = _CatalogState<_ConsultaExternaBolsa> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalConsultaExternaBolsa = _ModalCatalog<_ConsultaExternaBolsa>;

export type _GetConsultaExternaBolsaColumnsProps = _GetCatalogColumnsProps<_ConsultaExternaBolsa>;
