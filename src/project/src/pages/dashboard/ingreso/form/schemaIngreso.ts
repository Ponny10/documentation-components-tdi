import z from 'zod';

import { optionalNumber, requiredSelect } from 'utils/constants';
import { schemaPaciente, schemaPacienteBase } from './schemaPaciente';
import { schemaPredonador, schemaPredonadorBase } from './schemaPredonador';
import type { privados } from 'utils/apiEndpoints';

export const _schemaIngreso = z.object({
    ingresoId: optionalNumber,
    motivoCambio: z.string().trim().optional(),
    parentescoFk: optionalNumber,
    tipoDonacionFk: requiredSelect(),
    tipoExtraccionFk: requiredSelect(),
    tipoUsoTerapeuticoFk: optionalNumber,
});

export const schemaIngreso = z.object({
    ingreso: _schemaIngreso,
    donador: schemaPredonador,
    paciente: schemaPaciente.optional(),
});

const camposAfiliacion = {
    tipoDerechoHabienteFk: true,
    agregadoMedico: true,
    convenioFk: true,
    nss: true,
    idee: true,
    procedenciaFk: true,
} as const;

export const schemaIngresoPrivadoV1 = schemaIngreso.extend({
    donador: schemaPredonadorBase.omit({ ...camposAfiliacion, observaciones: true }),
    paciente: schemaPacienteBase.omit(camposAfiliacion).optional(),
});

const esquemasIngreso = {
    habitual: schemaIngreso,
    v1: schemaIngresoPrivadoV1,
} satisfies Record<'habitual' | keyof typeof privados.ingresoCreation.create, z.ZodObject>;

export const makeSchemaIngreso = (
    tiposDonacion: { id: number; descripcion: string }[],
    isEditing = false,
    version: keyof typeof esquemasIngreso = 'habitual',
) =>
    esquemasIngreso[version].superRefine((data, ctx) => {
        if (isEditing && !data.ingreso.motivoCambio?.trim()) {
            ctx.addIssue({
                path: ['ingreso', 'motivoCambio'],
                code: z.ZodIssueCode.custom,
                message: 'El motivo del cambio es obligatorio.',
            });
        }

        const tipoSeleccionado = tiposDonacion.find(
            (donation) => donation.id === data.ingreso.tipoDonacionFk,
        );

        if (!tipoSeleccionado) return;

        if ([2, 3].includes(tipoSeleccionado.id) && !data.paciente) {
            ctx.addIssue({
                path: ['paciente'],
                code: z.ZodIssueCode.custom,
                message: 'Debe registrar un paciente para este tipo de donación',
            });
        }
    });
