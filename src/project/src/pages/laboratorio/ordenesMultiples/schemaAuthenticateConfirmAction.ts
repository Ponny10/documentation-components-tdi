import z from 'zod';

export const schemaAuthenticateConfirmAction = (isReasonVisible: boolean) =>
    z
        .object({
            password: z.string().trim().min(1, 'La contraseña no puede estar vacía'),
            motivoCancelacion: z.string().optional(),
        })
        .superRefine((data, ctx) => {
            if (isReasonVisible && !data.motivoCancelacion?.trim()) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'El motivo de cancelación no puede estar vacío',
                    path: ['motivoCancelacion'],
                });
            }
        });

export type _SchemaAuthenticateConfirmAction = z.infer<
    ReturnType<typeof schemaAuthenticateConfirmAction>
>;
