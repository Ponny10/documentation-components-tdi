import z from 'zod';

import { requiredText } from 'src/utils/constants';

export const schemaPerfilUsuario = z
    .object({
        contraseñaAnterior: requiredText(),
        contraseñaNueva: requiredText(),
        contraseñaNuevaConfirmacion: requiredText(),
    })
    .refine((data) => data.contraseñaNueva === data.contraseñaNuevaConfirmacion, {
        path: ['contraseñaNuevaConfirmacion'],
        message: 'Las contraseñas no coinciden',
    });

export type _SchemaPerfilUsuario = z.infer<typeof schemaPerfilUsuario>;
