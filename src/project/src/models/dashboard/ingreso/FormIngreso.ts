import type z from 'zod';

import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { schemaBuscarPaciente } from 'pages/dashboard/ingreso/form/schemaBuscarPaciente';
import type { schemaBuscarPredonador } from 'pages/dashboard/ingreso/form/schemaBuscarPredonador';
import type {
    schemaIngreso,
    schemaIngresoPrivadoV1,
} from 'pages/dashboard/ingreso/form/schemaIngreso';
import type { schemaPredonador } from 'pages/dashboard/ingreso/form/schemaPredonador';
import type { _TipoFirmaIngreso } from 'models/general/firmas';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

export interface _FormIngresoState {
    donador: _ResponseApiData<_Donador>;
    donadorSelect: _DonadorResponseAPI;
    ingreso: _IngresoResponse;
    modalError: _ModalError;
    orderColumnsDonador: _OrderColumns[];
    pacienteSelected: _Paciente | null;
    pacienteSimilar: boolean;
    pacienteSimilarProps: {
        apePaterno?: string;
        apeMaterno?: string;
        nombre: string;
    };
    showModalSearchPredonante: boolean;
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    loadingSubmit: boolean;
}

export type _FirmasIngresoState = Record<_TipoFirmaIngreso, string | null>;

export type _GuardarFirmasIngresoPayload = {
    ingresoFk: number;
    firmas: _FirmasIngresoState;
};

export type _ModalError = {
    messageError: string | null;
    showModalError: boolean;
};

export type _SchemaBuscarPredonador = z.infer<typeof schemaBuscarPredonador>;
export type _SchemaBuscarPaciente = z.infer<typeof schemaBuscarPaciente>;
export type _SchemaPredonador = z.infer<typeof schemaPredonador>;
export type _SchemaIngreso = z.infer<typeof schemaIngreso>;

export type _RequestParamsDonador = {
    page: number;
    pageSize: number;
} & _SchemaBuscarPredonador;

export type _RequestParamsPaciente = {
    busqueda?: string;
    clave?: string;
    curp?: string;
    idSexo?: number;
    page: number;
    pageSize: number;
} & _SchemaBuscarPaciente;

export type _IngresoRequest = _SchemaIngreso | z.infer<typeof schemaIngresoPrivadoV1>;

export type _IngresoSaveResponse = {
    ingresoId?: number;
    ingreso?: { ingresoId?: number };
    donador?: { donadorId?: number };
};

export type _Ingreso = {
    ingresoId: number;
    motivoCambio?: string;
    motivoModificacion?: string | null;
    clave: string;
    externo: boolean;
    puestoSangrado: boolean;
    donadorFk: number;
    donador: string;
    pacienteFk: number;
    paciente: string;
    parentescoFk: null;
    parentesco: string;
    tipoUsoTerapeuticoFk: number | null;
    tipoUsoTerapeutico: string;
    estatusDonadorFk: number;
    estatusDonador: string;
    motivoRechazoFk: null;
    motivoRechazo: string;
    complemento: null;
    comentarios: null;
    diasRechazo: null;
    turnoFk: null;
    turno: string;
    etiquetasImpresas: boolean;
    fkUsuarioEnHistoriaClinica: null;
    usuarioEnHistoriaClinica: string;
    fkUsuarioEvaluoHistoriaClinica: null;
    usuarioEvaluoHistoriaClinica: string;
    estatusIngresoFk: number;
    estatusIngreso: string;
    tipoExtraccionFk: number | null;
    tipoExtraccion: string;
    tipoDonacionFk: null;
    tipoDonacion: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo?: Date;
    usuarioModificoFk: number;
    usuarioModifico: string;
    fechaModifico?: Date;
};

export type _Donador = {
    donadorId?: number;
    clave?: string;
    idee?: string;
    nss?: string;
    agregadoMedico?: string;
    registroPatronal?: string;
    curp: string;
    nombre?: string;
    apPaterno?: string;
    apMaterno?: string;
    tipoDerechoHabienteFk?: number;
    fechaNacimiento?: Date | null;
    fechaDefuncion?: Date;
    grupoSanguineoFk?: number;
    grupoRhfk?: number;
    foto?: string;
    huella?: string;
    huellaImagen?: string;
    identificacion?: string;
    sexoFk?: number;
    procedenciaFk?: number;
    convenioFk?: number;
    documentoFk?: number;
    escolaridadFk?: number;
    religionFk?: number;
    ocupacionFk?: number;
    estadoCivilFk?: number;
    unidadMedicaFk?: number;
    paisNacimientoFk?: number;
    estadoNacimientoFk?: number;
    municipioNacimientoFk?: number;
    localidadNacimientoFk?: number;
    pais5añosFk?: number;
    estado5añosFk?: number;
    municipio5añosFk?: number;
    localidad5añosFk?: number;
    paisFk?: number;
    estadoFk?: number;
    municipioFk?: number;
    localidadFk?: number;
    colonia?: string;
    calle?: string;
    numExt?: string;
    numInt?: string;
    codigoPostal?: string;
    telefono?: string;
    celular?: string;
    email?: string;
    telefonoReferencia?: string;
    nombreReferencia?: string;
    empresa?: string;
    domicilioEmpresa?: string;
    telefonoEmpresa?: string;
    registradoCsi?: boolean;
    usuarioCreoFk?: number;
    fechaCreo?: Date;
    usuarioModificoFk?: number;
    fechaModifico?: Date;
    tipoDonadorFk?: number;
    observaciones?: string;
};
export type _Paciente = {
    agregadoMedico?: string;
    apMaterno?: string;
    apPaterno?: string;
    calle?: string;
    cama?: string;
    celular?: string;
    clave?: string;
    codigoPostal?: string;
    colonia?: string;
    comentarios?: string;
    convenioFk?: number;
    curp: string;
    diagnosticoFk?: number;
    email?: string;
    especialidadFk?: number;
    estado5añosFk?: number;
    estadoCivilFk?: number;
    estadoFk?: number;
    estadoNacimientoFk?: number;
    fechaDefuncion?: string | null;
    fechaCreo?: string | null;
    fechaModifico?: string | null;
    fechaNacimiento?: string;
    grupoRhfk?: GrupoRH;
    grupoSanguineoFk?: GrupoSanguineo;
    idee?: string;
    localidad5añosFk?: number;
    localidadFk?: number;
    localidadNacimientoFk?: number;
    municipio5añosFk?: number;
    municipioFk?: number;
    municipioNacimientoFk?: number;
    nombre?: string;
    nss?: string;
    numExt?: string;
    numInt?: string;
    ocupacionFk?: number;
    pacienteId?: number;
    pais5añosFk?: number;
    paisFk?: number;
    paisNacimientoFk?: number;
    procedenciaFk?: number;
    registradoCsi?: boolean;
    registroPatronal?: string;
    sexo: string;
    sexoFk?: number;
    telefono?: string;
    tipoDerechoHabienteFK?: number;
    unidadMedicaFk?: number;
};

export type _EstadosRequest = {
    paisFk: number;
    estados: _OpcionEstados;
};

export type _OpcionEstados =
    | 'Estados5AniosDonador'
    | 'EstadosActualDonador'
    | 'EstadosNacimientoDonador'
    | 'EstadosPaciente';

export type _ItemCatalogStates = {
    data: _ItemCatalog[];
    type: _OpcionEstados;
};

export type _OpcionMunicipio =
    | 'Municipios5AniosDonador'
    | 'MunicipiosActualDonador'
    | 'MunicipiosNacimientoDonador'
    | 'MunicipiosPaciente';

export type _MunicipiosRequest = {
    estadoFk: number;
    municipio: _OpcionMunicipio;
};

export type _ItemCatalogMunicipios = {
    data: _ItemCatalog[];
    type: _OpcionMunicipio;
};

export type _OpcionLocalidad =
    | 'Localidades5AniosDonador'
    | 'LocalidadesActualDonador'
    | 'LocalidadesNacimientoDonador'
    | 'LocalidadesPaciente';

export type _LocalidadRequest = {
    municipioFk: number;
    localidad: _OpcionLocalidad;
};

export type _ItemCatalogLocalidad = {
    data: _ItemCatalog[];
    type: _OpcionLocalidad;
};

//* Tipado para el response de Ingreso
export type IngresoResponseAPI = {
    ingreso: _Ingreso;
    donador: _DonadorResponseAPI;
    paciente: _DonadorResponseAPI;
    usuarioCreoFk: number;
    usuarioCreo: null;
    fechaCreo: Date;
    usuarioModificoFk: number;
    usuarioModifico: null;
    fechaModifico: Date;
};

export type _DonadorResponseAPI = {
    donadorId: number;
    clave: string;
    idee?: string;
    nss: string;
    agregadoMedico: string;
    registroPatronal: string;
    curp: string;
    nombre: string;
    apPaterno: string;
    apMaterno: string;
    tipoDerechoHabienteFk: number;
    tipoDerechoHabiente: null | string;
    fechaNacimiento: Date | null;
    fechaDefuncion: Date | null;
    grupoSanguineoFk: number;
    grupoSanguineo: null | string;
    grupoRhfk: number;
    grupoRh: null | string;
    foto?: string;
    huella?: string;
    huellaImagen?: string;
    identificacion?: string;
    sexoFk: number;
    sexo: null | string;
    procedenciaFk: number;
    procedencia: null | string;
    convenioFk: number;
    convenio: null | string;
    documentoFk?: number;
    documento?: string;
    escolaridadFk?: number;
    escolaridad?: string;
    religionFk?: number;
    religion?: string;
    ocupacionFk: number;
    ocupacion: null;
    estadoCivilFk: number;
    estadoCivil: null | string;
    unidadMedicaFk: number;
    unidadMedica: null | string;
    paisNacimientoFk: number;
    paisNacimiento: null | string;
    estadoNacimientoFk: number;
    estadoNacimiento: null | string;
    municipioNacimientoFk: number;
    municipioNacimiento: null | string;
    localidadNacimientoFk: number;
    localidadNacimiento: null | string;
    pais5añosFk: number;
    pais5años: null | string;
    estado5añosFk: number;
    estado5años: null | string;
    municipio5añosFk: number;
    municipio5años: null | string;
    localidad5añosFk: number;
    localidad5años: null | string;
    paisFk: number;
    pais: null | string;
    estadoFk: number;
    estado: null | string;
    municipioFk: number;
    municipio: null | string;
    localidadFk: number;
    localidad: null | string;
    colonia: string;
    calle: string;
    numExt: string;
    numInt: string;
    codigoPostal: string;
    telefono: string;
    celular: string;
    email: string;
    telefonoReferencia?: string;
    nombreReferencia?: string;
    empresa?: string;
    domicilioEmpresa?: string;
    telefonoEmpresa?: string;
    registradoCsi: boolean;
    tipoDonadorFk?: number;
    tipoDonador?: string;
    observaciones?: string;
    usuarioCreoFk: number;
    usuarioCreo: null | string;
    fechaCreo: Date | null;
    usuarioModificoFk: number;
    usuarioModifico: null | string;
    fechaModifico: Date | null;
    cama?: string;
    comentarios?: string;
    diagnostico?: null;
    diagnosticoFk?: number;
    especialidad?: null;
    especialidadFk?: number;
    pacienteId?: number;
};

export type _IngresoResponseAPI = {
    ingresoId: number;
    motivoModificacion?: string | null;
    clave: string;
    externo: boolean;
    puestoSangrado: boolean;
    donadorFk: number;
    donador: string;
    pacienteFk: number;
    paciente: string;
    parentescoFk: number | null;
    parentesco: string;
    tipoUsoTerapeuticoFk: number;
    tipoUsoTerapeutico: string;
    estatusDonadorFk: number;
    estatusDonador: string;
    motivoRechazoFk: null;
    motivoRechazo: string;
    complemento: null;
    comentarios: null;
    diasRechazo: null;
    turnoFk: null;
    turno: string;
    etiquetasImpresas: boolean;
    fkUsuarioEnHistoriaClinica: null;
    usuarioEnHistoriaClinica: string;
    fkUsuarioEvaluoHistoriaClinica: null;
    usuarioEvaluoHistoriaClinica: string;
    estatusIngresoFk: number;
    estatusIngreso: string;
    tipoExtraccionFk: number;
    tipoExtraccion: string;
    tipoDonacionFk: number;
    tipoDonacion: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo?: Date;
    usuarioModificoFk: number;
    usuarioModifico: string;
    fechaModifico?: Date;
};

export type _IngresoResponse = {
    data: _IngresoResponseAPI;
    usuarioCreoFk: number;
    usuarioCreo: string | null;
    fechaCreo?: Date;
    usuarioModificoFk: number;
    usuarioModifico: string | null;
    fechaModifico?: Date;
};

export interface _ResponseIngreso {
    ingreso: _IngresoResponseAPI;
    donador: _DonadorResponseAPI;
    paciente: _Paciente;
    usuarioCreoFk: number;
    usuarioCreo: null;
    fechaCreo: Date;
    usuarioModificoFk: number;
    usuarioModifico: null;
    fechaModifico: Date;
}
