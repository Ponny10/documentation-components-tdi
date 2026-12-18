import { optionalNumber, requiredNumber } from 'src/utils/constants';
import z from 'zod';

export const schemaMedida = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    unidadMedidaFk: requiredNumber,
    tipoDatoFk: requiredNumber,
    sexoFk: optionalNumber,
    orden: z.coerce.number({ error: 'Campo requerido' }).gt(0, { error: 'Debe ser mayor que 0' }),
    activo: z.boolean().optional(),
    obligatoria: z.boolean().optional(),
});

export type _SchemaMedida = z.infer<typeof schemaMedida>;
