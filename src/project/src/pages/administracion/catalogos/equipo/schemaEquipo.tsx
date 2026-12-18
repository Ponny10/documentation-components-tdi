import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaEquipo = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    correo: z.email({ error: 'Correo electrónico inválido' }),
    telefono: requiredNumber,
    ManualPdf: z.instanceof(File).optional(),
    noSerie: z.string().nonempty({ error: 'Campo requerido' }),
    bitDatos: requiredNumber,
    bitStop: z.string().nonempty({ error: 'Campo requerido' }),
    paridad: z.string().nonempty({ error: 'Campo requerido' }),
    puerto: z.string().nonempty({ error: 'Campo requerido' }),
    handshaking: z.string().nonempty({ error: 'Campo requerido' }),
    parReplace: z.boolean().optional(),
    baudRate: requiredNumber,
    activo: z.boolean().optional(),
});

export type _SchemaEquipo = z.infer<typeof schemaEquipo>;
