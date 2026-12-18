import z from 'zod';

export const schemaReservaciones = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    pacienteFk: z.number().int().positive({ error: 'Campo requerido' }),
    fechaCaducidad: z.string().nonempty({ error: 'Campo requerido' }),
    estatusReservacionFk: z.number().int().positive({ error: 'Campo requerido' }),
})

export type _SchemaReservaciones = z.infer<typeof schemaReservaciones>;