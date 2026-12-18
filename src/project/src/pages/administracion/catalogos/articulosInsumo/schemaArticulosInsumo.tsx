import z from 'zod';

const optionalNumber = z.coerce.number().nullable().optional();

export const schemaArticulosInsumo = z.object({
    activo: z.boolean(),
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    marca: z.string().nullable().optional(),
    presentacion: z.string().nullable().optional(),
    costo: z.coerce.number().min(0, { error: 'Debe ser mayor o igual a 0' }),
    usarCaducidad: z.boolean(),
    rendimiento: optionalNumber,
    unidad: z.string().nullable().optional(),
    minimoExistencia: optionalNumber,
    minimoCaducidad: optionalNumber,
    cantidad: optionalNumber,
});

export type _SchemaArticulosInsumo = z.infer<typeof schemaArticulosInsumo>;
