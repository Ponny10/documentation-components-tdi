import z from 'zod';

import { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import { REGEX_PATTERNS } from './validations/regexPatterns';
import { subYears } from 'date-fns';
import type { _Option } from 'models/components/select';

export const getMayorEdad = () => subYears(new Date(), 18);

export const pageSizeOptions = [10, 20, 50, 100];

export const requiredSelect = (message = 'Seleccione una opción') =>
    z.number({ error: message }).refine((value) => value > 0, {
        error: message,
    });

export const requiredText = (message = 'Campo requerido') =>
    z.string({ error: message }).trim().min(1, message);

export const optionalText = z.string().optional();

export const requiredNumber = z.preprocess(
    (value) => Number(value),
    z.number({ error: 'Campo requerido' }).min(1, { error: 'Campo requerido' }),
);

export const optionalNumber = z
    .preprocess(
        (value) => (value === '' || value === null || value === undefined ? null : Number(value)),
        z.number().nullable(),
    )
    .optional();

export const nssRule = z
    .string('Campo requerido')
    .trim()
    .refine((value) => !value || REGEX_PATTERNS.nss.regex.test(value), {
        message: 'Ingrese 10 caracteres numéricos',
    });

export const agregadoMedicoRule = z
    .string('Campo requerido')
    .trim()
    .refine((value) => !value || REGEX_PATTERNS.agregadoMedico.regex.test(value), {
        message: REGEX_PATTERNS.agregadoMedico.message,
    });

export const months: _Option[] = [
    {
        label: 'Enero',
        value: 1,
    },
    {
        label: 'Febrero',
        value: 2,
    },
    {
        label: 'Marzo',
        value: 3,
    },
    {
        label: 'Abril',
        value: 4,
    },
    {
        label: 'Mayo',
        value: 5,
    },
    {
        label: 'Junio',
        value: 6,
    },
    {
        label: 'Julio',
        value: 7,
    },
    {
        label: 'Agosto',
        value: 8,
    },
    {
        label: 'Septiembre',
        value: 9,
    },
    {
        label: 'Octubre',
        value: 10,
    },
    {
        label: 'Noviembre',
        value: 11,
    },
    {
        label: 'Diciembre',
        value: 12,
    },
];

export const DIAS_SEMANA: _Option[] = [
    {
        label: 'Lunes',
        value: 1,
    },
    {
        label: 'Martes',
        value: 2,
    },
    {
        label: 'Miercoles',
        value: 3,
    },
    {
        label: 'Jueves',
        value: 4,
    },
    {
        label: 'Viernes',
        value: 5,
    },
    {
        label: 'Sabado',
        value: 6,
    },
    {
        label: 'Domingo',
        value: 7,
    },
];

type TipoSangreInfo = {
    label: string;
    color: string;
    background: string;
};

export const tipoSangreDefault: TipoSangreInfo = {
    label: 'N/A',
    color: '#000000',
    background: '#FFFFFF',
};

export const gruposSanguineosDiccionario: Record<
    GrupoSanguineo,
    Record<GrupoRH, TipoSangreInfo>
> = {
    [GrupoSanguineo.A]: {
        [GrupoRH.EP]: { label: 'AEP', color: '#000000', background: '#ffff00' },
        [GrupoRH.Positivo]: { label: 'A+', color: '#000000', background: '#ffff00' },
        [GrupoRH.Negativo]: { label: 'A-', color: '#000000', background: '#ffff00' },
    },
    [GrupoSanguineo.A1]: {
        [GrupoRH.EP]: { label: 'A1EP', color: '#000000', background: '#ffff00' },
        [GrupoRH.Positivo]: { label: 'A1+', color: '#000000', background: '#ffff00' },
        [GrupoRH.Negativo]: { label: 'A1-', color: '#000000', background: '#ffff00' },
    },
    [GrupoSanguineo.A2]: {
        [GrupoRH.EP]: { label: 'A2EP', color: '#000000', background: '#ffff00' },
        [GrupoRH.Positivo]: { label: 'A2+', color: '#000000', background: '#ffff00' },
        [GrupoRH.Negativo]: { label: 'A2-', color: '#000000', background: '#ffff00' },
    },
    [GrupoSanguineo.B]: {
        [GrupoRH.EP]: { label: 'BEP', color: '#000000', background: '#00ace6' },
        [GrupoRH.Positivo]: { label: 'B+', color: '#000000', background: '#00ace6' },
        [GrupoRH.Negativo]: { label: 'B-', color: '#000000', background: '#00ace6' },
    },
    [GrupoSanguineo.AB]: {
        [GrupoRH.EP]: { label: 'ABEP', color: '#000000', background: '#ff0000' },
        [GrupoRH.Positivo]: { label: 'AB+', color: '#000000', background: '#ff0000' },
        [GrupoRH.Negativo]: { label: 'AB-', color: '#000000', background: '#ff0000' },
    },
    [GrupoSanguineo.A1B]: {
        [GrupoRH.EP]: { label: 'A1BEP', color: '#000000', background: '#ff0000' },
        [GrupoRH.Positivo]: { label: 'A1B+', color: '#000000', background: '#ff0000' },
        [GrupoRH.Negativo]: { label: 'A1B-', color: '#000000', background: '#ff0000' },
    },
    [GrupoSanguineo.A2B]: {
        [GrupoRH.EP]: { label: 'A2BEP', color: '#000000', background: '#ff0000' },
        [GrupoRH.Positivo]: { label: 'A2B+', color: '#000000', background: '#ff0000' },
        [GrupoRH.Negativo]: { label: 'A2B-', color: '#000000', background: '#ff0000' },
    },
    [GrupoSanguineo.O]: {
        [GrupoRH.EP]: { label: 'OEP', color: '#FFFFFF', background: '#000000' },
        [GrupoRH.Positivo]: { label: 'O+', color: '#FFFFFF', background: '#000000' },
        [GrupoRH.Negativo]: { label: 'O-', color: '#FFFFFF', background: '#000000' },
    },
    [GrupoSanguineo.EP]: {
        [GrupoRH.EP]: { label: 'EP', color: '#FFFFFF', background: '#000000' },
        [GrupoRH.Positivo]: { label: 'EP+', color: '#FFFFFF', background: '#000000' },
        [GrupoRH.Negativo]: { label: 'EP-', color: '#FFFFFF', background: '#000000' },
    },
};

export const estatusIngreso = {
    ORDEN_PENDIENTE: 1,
    HISTORIA_CLINICA_PENDIENTE: 2,
    HISTORIA_CLINICA_PENDIENTE_VALIDACION: 3,
    ACEPTADO: 4,
    RECHAZADO: 5,
    CANCELADO: 6,
    PENDIENTE_GENERAR_BOLSA: 7,
} as const;

export const TipoDato = {
    NUMERICO: 1,
    BOOLEANO: 2,
    TEXT: 3,
    FECHA: 4,
    CATALOGO: 5,
} as const;

export type TipoDato = (typeof TipoDato)[keyof typeof TipoDato];
export type TipoDatoClave = keyof typeof TipoDato;

export const Disponibilidad = {
    EN_ALMACEN: 0,
    DISPONIBLE: 1,
};

export type DisponibilidadType = (typeof Disponibilidad)[keyof typeof Disponibilidad];
export type DisponibilidadClave = keyof typeof Disponibilidad;

export const TipoOrden = {
    PACIENTE: 3,
    BOLSA: 2,
    INGRESO: 1,
    PUESTO_SANGRADO: 4,
} as const;

export type TipoOrden = (typeof TipoOrden)[keyof typeof TipoOrden];
export type TipoOrdenClave = keyof typeof TipoOrden;
