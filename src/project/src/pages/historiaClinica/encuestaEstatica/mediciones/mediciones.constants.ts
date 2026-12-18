export const MEDIDA_FK = {
    GESTAS: 143,
    CESAREAS: 142,
    FECHA_ULTIMA_CESAREA: 149,
    PARTOS: 144,
    FECHA_ULTIMO_PARTO: 19,
    ABORTOS: 141,
    FECHA_ULTIMO_ABORTO: 140,
    TALLA: 1,
    PESO: 2,
    FRECUENCIA_CARDIACA: 6,
    TEMPERATURA: 8,
    CADERA: 45,
    CINTURA: 61,
    PRESION_ARTERIAL: 145,
} as const;

export const FECHA_DEPENDE_DE: Partial<Record<number, number>> = {
    [MEDIDA_FK.FECHA_ULTIMA_CESAREA]: MEDIDA_FK.CESAREAS,
    [MEDIDA_FK.FECHA_ULTIMO_PARTO]: MEDIDA_FK.PARTOS,
    [MEDIDA_FK.FECHA_ULTIMO_ABORTO]: MEDIDA_FK.ABORTOS,
};

type _RangoMedida = {
    min: number;
    max: number;
    entero?: boolean;
    unidad: string;
    etiqueta: string;
};

export const RANGOS_MEDIDA: Partial<Record<number, _RangoMedida>> = {
    [MEDIDA_FK.TALLA]: { min: 0.4, max: 2.4, unidad: 'm', etiqueta: 'La talla' },
    [MEDIDA_FK.PESO]: { min: 30, max: 300, unidad: 'kg', etiqueta: 'El peso' },
    [MEDIDA_FK.FRECUENCIA_CARDIACA]: {
        min: 30,
        max: 220,
        entero: true,
        unidad: 'lat/min',
        etiqueta: 'La frecuencia cardiaca',
    },
    [MEDIDA_FK.TEMPERATURA]: { min: 34, max: 42, unidad: '°C', etiqueta: 'La temperatura' },
    [MEDIDA_FK.CADERA]: { min: 50, max: 200, unidad: 'cm', etiqueta: 'La cadera' },
    [MEDIDA_FK.CINTURA]: { min: 40, max: 200, unidad: 'cm', etiqueta: 'La cintura' },
    [MEDIDA_FK.GESTAS]: { min: 0, max: 20, entero: true, unidad: '', etiqueta: 'Las gestas' },
    [MEDIDA_FK.CESAREAS]: { min: 1, max: 10, entero: true, unidad: '', etiqueta: 'Las cesáreas' },
    [MEDIDA_FK.PARTOS]: { min: 1, max: 20, entero: true, unidad: '', etiqueta: 'Los partos' },
    [MEDIDA_FK.ABORTOS]: { min: 1, max: 15, entero: true, unidad: '', etiqueta: 'Los abortos' },
};

export const RANGO_PRESION = {
    sistolica: { min: 60, max: 250 },
    diastolica: { min: 30, max: 150 },
} as const;
