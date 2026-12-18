import { schemaDonadorBase } from './schemaDonador';

export const schemaDonadorPrivadoV1Base = schemaDonadorBase.omit({
    idee: true,
    nss: true,
    agregadoMedico: true,
    tipoDerechoHabienteFk: true,
    procedenciaFk: true,
    convenioFk: true,
    observaciones: true,
});

export const schemaDonadorPrivadoV1 = schemaDonadorPrivadoV1Base.refine(
    ({ colonia, localidadFk }) => Boolean(colonia?.trim()) || (localidadFk ?? 0) > 0,
    {
        path: ['colonia'],
        error: 'Debe especificar al menos la colonia o la localidad de residencia actual.',
    },
);
