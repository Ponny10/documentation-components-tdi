import type {
    _CatalogState,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from 'models/administracion/catalogos/baseCatalog';

export type _ConsultaExternaDonadorResponse = {
    donadorId: number;
    clave: string;
    idee: string | null;
    nss: string | null;
    agregadoMedico: string | null;
    registroPatronal: string | null;
    curp: string | null;
    nombre: string;
    apPaterno: string;
    apMaterno: string | null;
    tipoDerechoHabienteFk: number | null;
    tipoDerechoHabiente: string | null;
    fechaNacimiento: string | null;
    fechaDefuncion: string | null;
    grupoSanguineoFk: number | null;
    grupoSanguineo: string | null;
    grupoRhfk: number | null;
    grupoRh: string | null;
    foto: string | null;
    huella: string | null;
    huellaImagen: string | null;
    identificacion: string | null;
    sexoFk: number | null;
    sexo: string | null;
    procedenciaFk: number | null;
    procedencia: string | null;
    convenioFk: number | null;
    convenio: string | null;
    documentoFk: number | null;
    documento: string | null;
    escolaridadFk: number | null;
    escolaridad: string | null;
    religionFk: number | null;
    religion: string | null;
    ocupacionFk: number | null;
    ocupacion: string | null;
    estadoCivilFk: number | null;
    estadoCivil: string | null;
    unidadMedicaFk: number | null;
    unidadMedica: string | null;
    paisNacimientoFk: number | null;
    paisNacimiento: string | null;
    estadoNacimientoFk: number | null;
    estadoNacimiento: string | null;
    municipioNacimientoFk: number | null;
    municipioNacimiento: string | null;
    localidadNacimientoFk: number | null;
    localidadNacimiento: string | null;
    pais5añosFk: number | null;
    pais5años: string | null;
    estado5añosFk: number | null;
    estado5años: string | null;
    municipio5añosFk: number | null;
    municipio5años: string | null;
    localidad5añosFk: number | null;
    localidad5años: string | null;
    paisFk: number | null;
    pais: string | null;
    estadoFk: number | null;
    estado: string | null;
    municipioFk: number | null;
    municipio: string | null;
    localidadFk: number | null;
    localidad: string | null;
    colonia: string | null;
    calle: string | null;
    numExt: string | null;
    numInt: string | null;
    codigoPostal: string | null;
    telefono: string | null;
    celular: string | null;
    email: string | null;
    telefonoReferencia: string | null;
    nombreReferencia: string | null;
    empresa: string | null;
    domicilioEmpresa: string | null;
    telefonoEmpresa: string | null;
    registradoCsi: boolean;
    tipoDonadorFk: number | null;
    tipoDonador: string | null;
    observaciones: string | null;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number;
    usuarioModifico: string;
    fechaModifico: string;
};

export type _ConsultaExternaDonador = Omit<
    _ConsultaExternaDonadorResponse,
    'usuarioCreoFk' | 'usuarioModificoFk'
> & {
    idUsuarioCreo: number;
    idUsuarioModifico: number;
    paisId: number | null;
};

export type _ConsultaExternaDonadorSearchRequest = _RequestParamsSearch & {
    externalUnidadMedicaId: number;
};

export type _ConsultaExternaDonadorState = _CatalogState<_ConsultaExternaDonador> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};

export type _ModalConsultaExternaDonador = _ModalCatalog<_ConsultaExternaDonador>;

export type _GetConsultaExternaDonadorColumnsProps =
    _GetCatalogColumnsProps<_ConsultaExternaDonador>;
