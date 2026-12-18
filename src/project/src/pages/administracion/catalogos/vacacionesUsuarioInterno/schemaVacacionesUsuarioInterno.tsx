import z from 'zod';

export const schemaVacacionesUsuarioInterno = z.object({
    fechaFinal: z.coerce.date({ error: 'Campo requerido' }),
    fechaInicial: z.coerce.date({ error: 'Campo requerido' }),
    usuarioInternoFk: z.coerce.number({ error: 'Campo requerido' }),
});

export type VacacionesUsuarioInternoFormInput = z.input<typeof schemaVacacionesUsuarioInterno>;

export type VacacionesUsuarioInternoFormOutput = z.output<typeof schemaVacacionesUsuarioInterno>;

export type _SchemaVacacionesUsuarioInterno = z.infer<typeof schemaVacacionesUsuarioInterno>;
