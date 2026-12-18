import { schemaPacienteBase } from './schemaPaciente';

export const schemaPacientePrivadoV1 = schemaPacienteBase.omit({
    idee: true,
    nss: true,
    agregadoMedico: true,
    tipoDerechoHabienteFk: true,
    procedenciaFk: true,
    convenioFk: true,
});

export const schemaEdicionPacientePrivadoV1 = schemaPacientePrivadoV1.omit({ clave: true });
