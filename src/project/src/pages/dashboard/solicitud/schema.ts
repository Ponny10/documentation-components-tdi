import { requiredSelect } from 'src/utils/constants';
import z from 'zod';

const optionalPositiveNumber = (message: string) =>
    z
        .union([z.string(), z.number(), z.null()])
        .optional()
        .refine(
            (value) => value === '' || value === null || value === undefined || Number(value) > 0,
            { message },
        );

const requiredPositiveNumber = (message: string) =>
    z
        .union([z.string(), z.number(), z.null()])
        .optional()
        .refine(
            (value) => value !== '' && value !== null && value !== undefined && Number(value) > 0,
            { message },
        );

export const solicitudSchema = z
    .object({
        diagnosticoFk: requiredSelect('Seleccione diagnóstico'),
        diagnosticoDetalle: z.string(),
        medicoFk: requiredSelect('Seleccione médico'),
        medicoDetalle: z.string(),
        servicioFk: requiredSelect('Seleccione servicio'),
        comentarios: z.string(),
        pacienteFk: requiredSelect('Seleccione paciente'),
        paciente: z.string().trim().min(1, 'Seleccione paciente'),
        fechaHoraSolicitud: z.string(),
        numCama: z.string().nullable().optional(),
        brazalete: z.string(),
        prioridadSolicitudFk: requiredSelect('Seleccione prioridad'),
        volumenSolicitadoMl: optionalPositiveNumber('Capture volumen mayor a 0'),
        aplicacionInmediataOquirofanoMl: requiredPositiveNumber(
            'Capture aplicación inmediata mayor a 0',
        ),
        enReservaMl: optionalPositiveNumber('Capture volumen en reserva mayor a 0'),
        seIgnoraGrupoSanguineo: z.boolean(),
        hto: optionalPositiveNumber('Capture Hematocrito mayor a 0'),
        hb: optionalPositiveNumber('Capture Hemoglobina mayor a 0'),
        plaq: optionalPositiveNumber('Capture Plaquetas mayor a 0'),
        externo: z.boolean(),
        hospitalizado: z.boolean(),
        transfusionesPrevias: z.boolean(),
        fechaUltimaTransfusion: z.string(),
        reaccionesTransfusionales: z.boolean(),
        detalleReaccionTransfusional: z.string(),
        embarazosPrevios: z.boolean(),
        numeroGestaciones: optionalPositiveNumber('Capture número de gestaciones mayor a 0'),
        neonatoEnfermedadHemolitica: z.boolean(),
        indicacionTransfusion: z.string(),
        fechaHoraTransfusion: z.string(),
        componentes: z
            .array(
                z.object({
                    componenteFk: requiredSelect('Seleccione componente'),
                    cantidad: z.union([
                        z.number().positive('Capture cantidad'),
                        z.string().regex(/^[1-9]\d*$/, 'Capture cantidad'),
                    ]),
                }),
            )
            .min(1, 'Agregue al menos un componente'),
    })
    .superRefine((value, ctx) => {
        if (value.externo === value.hospitalizado) {
            const message = 'Seleccione Externo u Hospitalizado';
            ctx.addIssue({ code: 'custom', message, path: ['externo'] });
            ctx.addIssue({ code: 'custom', message, path: ['hospitalizado'] });
        }
    })
    .refine(
        (value) => !value.transfusionesPrevias || Boolean(value.fechaUltimaTransfusion.trim()),
        {
            message: 'Capture fecha de última transfusión',
            path: ['fechaUltimaTransfusion'],
        },
    )
    .refine(
        (value) =>
            !value.reaccionesTransfusionales || Boolean(value.detalleReaccionTransfusional.trim()),
        {
            message: 'Capture detalle de reacción transfusional',
            path: ['detalleReaccionTransfusional'],
        },
    );

export const cancelacionSolicitudSchema = z.object({
    motivoCancelacion: z.string().trim().min(1, 'Capture motivo de cancelación'),
});

export const pacienteSearchSchema = z.object({
    nombre: z.string(),
    apellidoPaterno: z.string(),
    apellidoMaterno: z.string(),
});

export type _SolicitudSchema = z.output<typeof solicitudSchema>;
export type _CancelacionSolicitudSchema = z.infer<typeof cancelacionSolicitudSchema>;
export type _PacienteSearchSchema = z.infer<typeof pacienteSearchSchema>;
