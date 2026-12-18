import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { CompatibilidadFormValues } from 'models/dashboard/solicitud';

export const defaultFormValues: CompatibilidadFormValues = {
    nombrePaciente: '',
    edadPaciente: '',
    folioBolsa: '',
    componenteFk: undefined,
    donador: '',
    fechaExtraccion: '',
    fechaCaducidad: '',
};

export const defaultOrderColumnsCompatibilidades: _OrderColumns[] = [
    {
        nombre: 'donadorNombre',
        field: 'Donador',
        orden: 1,
        visible: true,
    },
    {
        nombre: 'bolsaClave',
        field: 'Folio Bolsa',
        orden: 2,
        visible: true,
    },
    {
        nombre: 'grupoSanguineoDisponente',
        field: 'Grupo sanguíneo',
        orden: 3,
        visible: true,
    },
    {
        nombre: 'grupoRhDisponente',
        field: 'Rh',
        orden: 4,
        visible: true,
    },
    {
        nombre: 'componente',
        field: 'Componente',
        orden: 5,
        visible: true,
    },
    {
        nombre: 'volumen',
        field: 'Volumen',
        orden: 6,
        visible: true,
    },
    {
        nombre: 'fechaExtraccion',
        field: 'Fecha de extracción',
        orden: 7,
        visible: true,
    },
    {
        nombre: 'fechaCaducidad',
        field: 'Fecha de caducidad',
        orden: 8,
        visible: true,
    },
    {
        nombre: 'ordenClave',
        field: 'Orden',
        orden: 9,
        visible: true,
    },
    {
        nombre: 'compatible',
        field: 'Compatible',
        orden: 10,
        visible: true,
    },
    {
        nombre: 'transfundida',
        field: 'Transfundida',
        orden: 11,
        visible: true,
    },
];
