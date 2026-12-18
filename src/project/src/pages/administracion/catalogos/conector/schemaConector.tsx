import z from 'zod';

export const schemaConector = z
    .object({
        clave: z.string().nonempty({ error: 'Campo requerido' }),
        direccion: z.string().nonempty({ error: 'Campo requerido' }),
        servicio: z.string().nonempty({ error: 'Campo requerido' }),
        puerto: z
            .preprocess(
                (value: number): number | undefined =>
                    value === undefined ? undefined : Number(value),
                z
                    .number({ error: 'Solo números' })
                    .int({ message: 'Solo números enteros' })
                    .max(999999, { message: 'Máximo 6 dígitos' }),
            )
            .optional(),
        credenciales: z.boolean().optional(),
        usuario: z.string().optional(),
        contraseña: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.credenciales) {
            if (!data.usuario || data.usuario.trim() === '') {
                ctx.addIssue({
                    path: ['usuario'],
                    message: 'Campo requerido',
                    code: 'custom',
                });
            }
            if (!data.contraseña || data.contraseña.trim() === '') {
                ctx.addIssue({
                    path: ['contraseña'],
                    message: 'Campo requerido',
                    code: 'custom',
                });
            }
        }
    });

export type _SchemaConector = z.infer<typeof schemaConector>;
