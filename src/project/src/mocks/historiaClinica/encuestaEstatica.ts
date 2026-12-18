import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';

export type _MedicionesMock = {
    medicion: string;
    respuesta: number | boolean | string | null;
    typeInput?: 'text' | 'input' | 'checkbox' | 'date';
    unidadMedida: string;
};

const MEDICIONES_COLUMNS: _OrderColumns[] = [
    {
        field: 'Medición',
        nombre: 'medidas',
        orden: 1,
        visible: true,
    },
    {
        field: 'Resultado',
        nombre: 'respuesta',
        orden: 2,
        visible: true,
    },
    {
        field: 'Unidad de medida',
        nombre: 'unidadMedidaSimbolo',
        orden: 3,
        visible: true,
    },
];

const EXPLORACIONES_COLUMNS: _OrderColumns[] = [
    {
        field: 'Medición',
        nombre: 'exploracion',
        orden: 1,
        visible: true,
    },
    {
        field: 'Resultado',
        nombre: 'respuesta',
        orden: 2,
        visible: true,
    },
    /* {
        field: 'Unidad de medida',
        nombre: 'unidadMedidaSimbolo',
        orden: 3,
        visible: true,
    }, */
];

const MEDICIONES: _MedicionesMock[] = [
    {
        medicion: 'Altura',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'm',
    },
    {
        medicion: 'Tensión arterial sistólica',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'mmHg',
    },
    {
        medicion: 'Tensión arterial distolica',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'mmHg',
    },
    {
        medicion: 'Peso',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'kg',
    },
    {
        medicion: 'Cadera',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'cm',
    },
    {
        medicion: 'Frecuencia cardiaca',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'lat/min',
    },
    {
        medicion: 'Cintura',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'cm',
    },
    {
        medicion: 'Temperatura corporal',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: '°C',
    },
];

const EXPLORACIONES_FISICAS: _MedicionesMock[] = [
    {
        medicion: 'Piel',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Normal / Anormal',
    },
    {
        medicion: 'Mucosas',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Normal / Anormal',
    },
    {
        medicion: 'Torax',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Normal / Anormal',
    },
    {
        medicion: 'Abdomen',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Normal / Anormal',
    },
    {
        medicion: 'Hepatomegalia',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Si / No',
    },
    {
        medicion: 'Esplenomegalia',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Si / No',
    },
    {
        medicion: 'Ganglios',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Si / No',
    },
    {
        medicion: 'Estado de venas adecuado',
        respuesta: false,
        typeInput: 'checkbox',
        unidadMedida: 'Si / No',
    },
];

const ANTECEDENTES_GINECO_OBSTRETICO: _MedicionesMock[] = [
    {
        medicion: 'Fecha última menstruación',
        respuesta: null,
        typeInput: 'date',
        unidadMedida: 'Fecha',
    },
    {
        medicion: 'Fecha último aborto',
        respuesta: null,
        typeInput: 'date',
        unidadMedida: 'Fecha',
    },
    {
        medicion: 'Fecha último parto',
        respuesta: null,
        typeInput: 'date',
        unidadMedida: 'Fecha',
    },
    {
        medicion: 'Número de abortos',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'Número',
    },
    {
        medicion: 'Número de cesáreas',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'Número',
    },
    {
        medicion: 'Número de gestas',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'Número',
    },
    {
        medicion: 'Número de partos',
        respuesta: null,
        typeInput: 'input',
        unidadMedida: 'Número',
    },
];

export {
    ANTECEDENTES_GINECO_OBSTRETICO,
    EXPLORACIONES_COLUMNS,
    EXPLORACIONES_FISICAS,
    MEDICIONES_COLUMNS,
    MEDICIONES,
};
