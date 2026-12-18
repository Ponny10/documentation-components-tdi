import { z } from 'zod';

export const schemaControlCodigo = z.object({
    controlFk: z.coerce.number().min(1, { message: 'Campo requerido' }),
    codigo: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    media: z.coerce.number(),
    desviacion: z.coerce.number().min(0.0001, { message: 'Debe ser mayor que 0' }),
});

export type _SchemaControlCodigo = z.infer<typeof schemaControlCodigo>;
