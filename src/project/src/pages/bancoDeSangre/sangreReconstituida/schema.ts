import z from 'zod';

import { requiredNumber } from 'src/utils/constants';

export const schemaSangreReconstituida = z.object({
    sangreReconstituida: z.string(),
    baja: z.string(),
    bolsaGenerada: z.string(),
    volumenPerdido: z.coerce.number().min(0, 'Debe ser mayor o igual a cero'),
    usarFechaMinimaVencimiento: z.boolean(),
    fechaExtraccion: z.string().min(1, 'Campo requerido'),
    fechaCaducidad: z.string(),
    grupoSanguineoFk: requiredNumber,
    grupoRhFk: requiredNumber,
    madreGrupoSanguineoFk: requiredNumber,
    madreGrupoRhFk: requiredNumber,
});

export const schemaBuscarBolsas = z.object({
    unidad: z.string(),
    producto: z.string(),
    donador: z.string(),
    fechaEntrada: z.string(),
});

export type _SchemaSangreReconstituida = z.infer<typeof schemaSangreReconstituida>;
export type _SchemaBuscarBolsas = z.infer<typeof schemaBuscarBolsas>;
