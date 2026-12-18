type _PatternRule = {
    regex: RegExp;
    message: string;
};

export const REGEX_PATTERNS = {
    agregadoMedico: {
        regex: /^\d[MF]\d{4}[A-Z]{2}$/,
        message:
            'El Agregado Médico debe tener formato: número + M/F + año + 2 letras mayúsculas.',
    },
    nss: {
        regex: /^[0-9]{10}$/,
        message: 'Ingrese 10 caracteres numéricos',
    },
    curp: {
        regex: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]{2}$/,
        message: 'CURP Invalido',
    },
} as const satisfies Record<string, _PatternRule>;
