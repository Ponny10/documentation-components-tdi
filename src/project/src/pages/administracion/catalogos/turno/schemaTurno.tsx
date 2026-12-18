import z from 'zod';

export const schemaTurno = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    horaInicio: z.date().nullable(),
    horaFinal: z.date().nullable(),
});

export type _SchemaTurno = z.infer<typeof schemaTurno>;
