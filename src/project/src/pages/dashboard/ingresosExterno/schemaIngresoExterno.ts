import z from 'zod';

const requiredText = (message: string) => z.string().min(1, message);
const text = z.string();
const numberText = z.string().regex(/^\d*$/, 'Debe ser numerico');

export const schemaIngresoExternoDetalle = z.object({
    ingresoExternoDetalleId: numberText,
    unidad: requiredText('Unidad requerida'),
    nombre: requiredText('Nombre requerido'),
    apPaterno: requiredText('Primer apellido requerido'),
    apMaterno: text,
    grupoSanguineoFk: numberText,
    grupoSanguineo: text,
    grupoRhFk: numberText,
    grupoRh: text,
    sexoFk: numberText,
    sexo: text,
    tipoExtraccionFk: numberText,
    tipoExtraccion: text,
    tipoDonacionFk: numberText,
    tipoDonacion: text,
    anticoagulanteFk: numberText,
    anticoagulante: text,
    du: numberText,
    fechaExt: text,
    fechaNacimiento: text,
    hb: text,
    hto: text,
    leu: text,
    plt: text,
    idee: text,
    pacienteFk: numberText,
    paciente: text,
});

export const schemaIngresoExterno = z.object({
    ingresoExternoId: numberText,
    clave: requiredText('Ingreso requerido'),
    envia: requiredText('Envia requerido'),
    unidadMedicaFk: numberText,
    unidadMedica: requiredText('Unidad medica requerida'),
    unidadMedicaOrigenFk: numberText,
    unidadMedicaOrigen: text,
    comentarios: text,
    usuarioCreoFk: numberText,
    usuarioCreo: text,
    fechaCreo: text,
    usuarioModificoFk: numberText,
    usuarioModifico: text,
    fechaModifico: text,
    totalBolsas: numberText,
    detalles: z.array(schemaIngresoExternoDetalle),
});

export type _SchemaIngresoExterno = z.infer<typeof schemaIngresoExterno>;
