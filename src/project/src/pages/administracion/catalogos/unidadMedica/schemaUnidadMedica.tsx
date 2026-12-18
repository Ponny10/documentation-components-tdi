import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaUnidadMedica = z.object({
    clave: z.string().nonempty({ error: 'Campo requerido' }),
    clavePresupuestal: z.string().nonempty({ error: 'Campo requerido' }),
    conexion: z.string().nonempty({ error: 'Campo requerido' }),
    delegacionFk: requiredNumber,
    descripcion: z.string().nonempty({ error: 'Campo requerido' }),
    direccion: z.string().optional(),
    prei: z.string().nonempty({ error: 'Campo requerido' }),
    sectorPublico: z.boolean({ error: 'Campo requerido' }),
    telefono: z.string().optional(),
    tipoUnidadMedicaFk: requiredNumber,
});

export type _SchemaUnidadMedica = z.infer<typeof schemaUnidadMedica>;
