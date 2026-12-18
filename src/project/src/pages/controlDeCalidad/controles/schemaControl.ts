import { z } from 'zod';

export const schemaControl = z.object({
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    lote: z.string().nonempty({ error: 'Campo requerido' }),
    marca: z.string().nonempty({ error: 'Campo requerido' }),
    fechaCaducidad: z.string().nonempty({ error: 'Campo requerido' }),
});

export type _SchemaControl = z.infer<typeof schemaControl>;
