import type { _Congelamiento } from 'models/bancoDeSangre/congelamiento';

export const congelamientosMock: _Congelamiento[] = Array.from({ length: 18 }, (_, index) => {
    const id = index + 1;

    return {
        congelamientoId: id,
        folio: `CONG-${String(id).padStart(4, '0')}`,
        bolsa: `BOL-${String(14500 + id)}`,
        componenteFk: (index % 3) + 1,
        componente: ['CE', 'PFC', 'CP'][index % 3],
        nombre: ['Concentrado eritrocitario', 'Plasma fresco congelado', 'Crioprecipitado'][
            index % 3
        ],
        tanqueFk: (index % 2) + 1,
        tanque: `Tanque ${String.fromCharCode(65 + (index % 2))}`,
        cajonFk: (index % 4) + 1,
        cajon: `Cajón ${(index % 4) + 1}`,
        rackFk: (index % 5) + 1,
        rack: `Rack ${(index % 5) + 1}`,
        posicionFk: (index % 6) + 1,
        posicion: `P-${String((index % 6) + 1).padStart(2, '0')}`,
        fechaCaducidad: '2026-12-31',
        fechaCaducidadCongelamiento: '2027-07-31',
        estatusCongelado: index % 4 !== 0,
        fechaCongelacion: '2026-08-01',
        fechaDescongelamiento: '',
        volumen: 180 + index * 5,
        viabilidad: 95 - (index % 5),
        orden: id,
    };
});
