import z, { url } from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaConexionUnidadMedica = z.object({
    unidadMedicaFk: requiredNumber,
    url: url({ message: 'URL no válida' }),
});

export type _SchemaConexionUnidadMedica = z.infer<typeof schemaConexionUnidadMedica>;
