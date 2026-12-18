import { z } from 'zod';

export const maxNombrePersona = 50;
export const caracterNombrePersona = /[A-ZÑÁÉÍÓÚÝÀÈÌÒÙÂÊÎÔÛÄËÏÖÜŸ0-9 '’]/i;

export const nombrePersona = z
    .string()
    .normalize()
    .max(maxNombrePersona, 'Ingrese hasta 50 caracteres')
    .refine(
        (value) => [...value].every((char) => caracterNombrePersona.test(char)),
        'Use solo letras, números, apóstrofes y espacios',
    )
    .trim()
    .toUpperCase();

export const nombrePersonaRequerido = (message = 'Campo requerido') =>
    nombrePersona.min(1, message);
