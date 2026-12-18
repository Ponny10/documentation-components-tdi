import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaCongelamiento = z.object({
    bolsa: z.string().trim().min(1, 'Campo requerido'),
    componenteFk: requiredNumber,
    nombre: z.string().trim().min(1, 'Campo requerido'),
    tanqueFk: requiredNumber,
    cajonFk: requiredNumber,
    rackFk: requiredNumber,
    posicionFk: requiredNumber,
    fechaCaducidad: z.string().min(1, 'Campo requerido'),
    fechaCaducidadCongelamiento: z.string().min(1, 'Campo requerido'),
    estatusCongelado: z.boolean(),
    fechaCongelacion: z.string().min(1, 'Campo requerido'),
    fechaDescongelamiento: z.string(),
    volumen: requiredNumber,
    viabilidad: z.coerce.number().min(0).max(100),
    orden: requiredNumber.refine(Number.isInteger, {
        message: 'Debe ser un número entero',
    }),
});

export type _SchemaCongelamiento = z.infer<typeof schemaCongelamiento>;
