import { z } from 'zod';

export const schemaEmpresa = z.object({
    nombreComercial: z.string().nonempty({ error: 'Campo requerido' }),
    razonSocial: z.string().nonempty({ error: 'Campo requerido' }),
    calle: z.string().nullable(),
    noExterior: z.string().nullable(),
    noInterior: z.string().nullable(),
    colonia: z.string().nullable(),
    paisFk: z.number().min(1, { message: 'Campo requerido' }),
    estadoFk: z.number().min(1, { message: 'Campo requerido' }),
    municipioFk: z.number().min(1, { message: 'Campo requerido' }),
    codigoPostal: z.string().nullable(),
    telefono: z.string().nullable(),
    rfc: z.string().nullable(),
    jefeServicioFk: z.number().min(1, { message: 'Campo requerido' }),
    delegacionFk: z.number().min(1, { message: 'Campo requerido' }),
    servicioFk: z.number().min(1, { message: 'Campo requerido' }),
    unidadMedicaFk: z.number().min(1, { message: 'Campo requerido' }),
    tipoBancoSangreFk: z.number().min(1, { message: 'Campo requerido' }),
    claveAplicacion: z.string().nonempty({ error: 'Campo requerido' }),
    clavePresupuestal: z.string().nonempty({ error: 'Campo requerido' }),
    contrato: z.string().nonempty({ error: 'Campo requerido' }),
    version: z.string().nullable(),
    instalacionIsbt: z.number().nullable(),
    puestoSangrado: z.boolean(),
    edadMinPaciente: z.number().nullable(),
    edadMaxPaciente: z.number().min(0),
    edadMinDonador: z.number().min(0),
    edadMaxDonador: z.number().min(0),
    imagenBase64: z.string().nullable(),
});

export type _SchemaEmpresa = z.infer<typeof schemaEmpresa>;
