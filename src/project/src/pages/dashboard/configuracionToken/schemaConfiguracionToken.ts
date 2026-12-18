import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaConfiguracionToken = z.object({
    minutosExpiracionAccessToken: requiredNumber,
    diasExpiracionRefreshToken: requiredNumber,
    maximoUsosRefreshToken: requiredNumber,
    minutosInactividadPermitida: requiredNumber,
});

export type _SchemaConfiguracionToken = z.infer<typeof schemaConfiguracionToken>;
