import { z } from 'zod';

export const schemaResultadoCalidad = z.object({
    calidadResultadoFk: z.coerce.number().min(1, { message: 'Campo requerido' }),
    fecha: z.string().nonempty({ error: 'Campo requerido' }),
    resultado: z.union([z.string(), z.number()]),
});

export type _SchemaResultadoCalidad = z.infer<typeof schemaResultadoCalidad>;
