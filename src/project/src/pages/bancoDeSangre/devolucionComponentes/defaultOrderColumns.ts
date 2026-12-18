import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';

export const defaultOrderColumnsDevolucionComponentes: _OrderColumns[] = [
    {
        nombre: 'Acciones',
        field: 'Acciones',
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
        nombre: 'componente',
        field: 'Componente',
        orden: 3,
        visible: true,
    },
    {
        nombre: 'fechaCaducidad',
        field: 'Fecha Caducidad',
        orden: 4,
        visible: true,
    },
    {
        nombre: 'volumen',
        field: 'Volumen (mL)',
        orden: 5,
        visible: true,
    },
    { nombre: 'devolucionMotivos', field: 'Motivo Devolución', orden: 6, visible: true },
];

export const defaultOrderColumnsAgregarBolsas: _OrderColumns[] = [
    { nombre: 'Seleccion', field: '', orden: 1, visible: true },
    { nombre: 'bolsaClave', field: 'Folio Bolsa', orden: 2, visible: true },
    { nombre: 'componente', field: 'Componente', orden: 3, visible: true },
    { nombre: 'fechaCaducidad', field: 'Fecha Caducidad', orden: 4, visible: true },
    { nombre: 'volumen', field: 'Volumen', orden: 5, visible: true },
];
