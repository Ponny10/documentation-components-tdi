import type { _OrdenesMultiples } from 'models/laboratorio/ordenesMultiples';

const ANALITOS_CON_SELECT = ['ABO', 'RH', 'PCE'] as const;
type _AnalitoConSelect = (typeof ANALITOS_CON_SELECT)[number];

export const esAnalitoConSelect = (clave: string): clave is _AnalitoConSelect =>
    (ANALITOS_CON_SELECT as readonly string[]).includes(clave);

export const findOrden = (results: _OrdenesMultiples[], ordenId: number) =>
    results.find((o) => o.ordenId === ordenId);

export const findEstudio = (results: _OrdenesMultiples[], ordenId: number, estudioId: number) => {
    const orden = findOrden(results, ordenId);
    return orden?.estudios.find((e) => e.estudioId === estudioId);
};

export const findAnalito = (
    results: _OrdenesMultiples[],
    ordenId: number,
    estudioId: number,
    analitoId: number,
) => {
    const estudio = findEstudio(results, ordenId, estudioId);
    return estudio?.analito.find((a) => a.analitoId === analitoId);
};
