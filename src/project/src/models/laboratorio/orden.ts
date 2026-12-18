import type { _CatalogState, _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _Paciente, _RequestParamsPaciente } from 'models/dashboard/ingreso/FormIngreso';

export type _PacienteSelect = {
    apMaterno: string;
    apPaterno: string;
    fechaNacimiento: string;
    nombre: string;
    nss: string;
    pacienteId: number;
    sexoFk: number;
    sexo: string;
    clave: string;
    idee?: string;
};

export type _OrdenRequest = {
    cama?: string;
    cita?: boolean;
    consultorio?: string;
    diagnosticoFk?: number;
    diagnosticoProbable?: string;
    enviada?: boolean;
    esExterno?: boolean;
    fechaCita: string;
    idEstudios: number[];
    lugarAtencionFk?: number;
    medicoFk: number;
    pacienteFk: number;
    recepcionFk?: number;
    tipoOrigenFk: number;
    turnoFk: number;
    unidadMedicaFk: number;
    urgente?: boolean;
};

export type _GetPacienteColumnsProps = {
    orderColumns: _OrderColumns[];
    setPacienteSelect: (paciente: _PacienteSelect) => void;
};

export type _OrdenState = {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    filterPaciente: _RequestParamsPaciente;
    paciente: _ResponseApiData<_Paciente>;
    orderColumnsPacientes: _OrderColumns[];
};
