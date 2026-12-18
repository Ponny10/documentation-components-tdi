import z from 'zod';

const requiredSelect = (message: string) => z.coerce.number().int().positive(message);
const optionalSelect = z
    .union([z.coerce.number().int().positive(), z.null(), z.literal('')])
    .optional()
    .transform((value) => (value === '' ? null : value));
const hasText = (value: string) => value.trim().length > 0;

export const solicitudProcesamientoEspecializadoSchema = z
    .object({
        procedimientoFk: requiredSelect('Seleccione procesamiento requerido'),
        tipo: z.enum(['lavado', 'reconstituido', 'irradiacion', '']),
        fechaHoraSolicitud: z.string(),
        observaciones: z.string().max(1000, 'Máximo 1000 caracteres'),
        medicoValidaBancoFk: optionalSelect,
        lavadoMotivoSolicitud: z.string(),
        lavadoFragmentacionFk: z.coerce.number(),
        numeroLavados: z.union([z.string(), z.number()]),
        lavadoFinalInvertido: z.boolean(),
        reconstituidoMotivoSolicitud: z.string(),
        horaEntregaFraccionamiento: z.string(),
        grupoSanguineoMadreFk: optionalSelect,
        grupoRhMadreFk: optionalSelect,
        grupoSanguineoHijoFk: optionalSelect,
        grupoRhHijoFk: optionalSelect,
        paqueteFragmentacionFk: z.coerce.number(),
        plasmaFragmentacionFk: z.coerce.number(),
        irradiacionFragmentacionFk: z.coerce.number(),
        componenteFk: z.coerce.number(),
        fechaHoraEntregaIrradiacion: z.string(),
        usuarioRecibeIrradiacionFk: optionalSelect,
        indicacionesIrradiacionFks: z.array(z.number()),
        otraIndicacion: z.string().max(512, 'Máximo 512 caracteres'),
        otraIndicacionRequerida: z.boolean(),
    })
    .superRefine((value, ctx) => {
        if (value.tipo === 'lavado') {
            if (!hasText(value.lavadoMotivoSolicitud)) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Capture motivo de la solicitud',
                    path: ['lavadoMotivoSolicitud'],
                });
            }
            if (value.lavadoFragmentacionFk <= 0) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Seleccione número de fracción',
                    path: ['lavadoFragmentacionFk'],
                });
            }
            if (Number(value.numeroLavados) <= 0) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Capture número de lavados',
                    path: ['numeroLavados'],
                });
            }
        }

        if (value.tipo === 'reconstituido') {
            if (!hasText(value.reconstituidoMotivoSolicitud)) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Capture motivo de la solicitud',
                    path: ['reconstituidoMotivoSolicitud'],
                });
            }
            if (value.paqueteFragmentacionFk <= 0) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Seleccione paquete',
                    path: ['paqueteFragmentacionFk'],
                });
            }
            if (value.plasmaFragmentacionFk <= 0) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Seleccione plasma',
                    path: ['plasmaFragmentacionFk'],
                });
            }
            if (
                value.paqueteFragmentacionFk > 0 &&
                value.paqueteFragmentacionFk === value.plasmaFragmentacionFk
            ) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'El paquete y el plasma no pueden ser la misma fracción',
                    path: ['plasmaFragmentacionFk'],
                });
            }
        }

        if (value.tipo === 'irradiacion') {
            if (value.irradiacionFragmentacionFk <= 0) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Seleccione número de fracción',
                    path: ['irradiacionFragmentacionFk'],
                });
            }
            if (value.componenteFk <= 0) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Seleccione componente',
                    path: ['componenteFk'],
                });
            }
            if (!value.indicacionesIrradiacionFks.length) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Seleccione al menos una indicación',
                    path: ['indicacionesIrradiacionFks'],
                });
            }
            if (value.otraIndicacionRequerida && !value.otraIndicacion.trim()) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Capture otra indicación',
                    path: ['otraIndicacion'],
                });
            }
        }
    });

export type _SolicitudProcesamientoEspecializadoInput = z.input<
    typeof solicitudProcesamientoEspecializadoSchema
>;

export type _SolicitudProcesamientoEspecializadoSchema = z.output<
    typeof solicitudProcesamientoEspecializadoSchema
>;
