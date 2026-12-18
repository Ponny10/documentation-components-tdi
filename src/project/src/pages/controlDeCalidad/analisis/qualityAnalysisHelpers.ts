import type { _ControlAnalisisPoint } from 'models/administracion/catalogos/controlAnalisis';

export const WESTGARD_RULES = [
    {
        code: '1-2s',
        label: '1-2s - Advertencia: excede el limite de 2 desviaciones estandar',
        severity: 'warning',
    },
    {
        code: '1-3s',
        label: '1-3s - Rechazo: excede el limite de 3 desviaciones estandar',
        severity: 'rejection',
    },
    {
        code: 'R-4s',
        label: 'R-4s - Rechazo: 2 puntos consecutivos estan a diferencia de 4 desviaciones o mas',
        severity: 'rejection',
    },
    {
        code: '2-2s',
        label: '2-2s - Rechazo: dos puntos consecutivos exceden del mismo lado 2 desviaciones estandar',
        severity: 'rejection',
    },
    {
        code: '4-1s',
        label: '4-1s - Rechazo: cuatro puntos exceden 1 desviacion estandar del mismo lado',
        severity: 'rejection',
    },
    {
        code: '8x',
        label: '8x - Rechazo: ocho puntos consecutivos caen del mismo lado de la media',
        severity: 'rejection',
    },
    {
        code: '10x',
        label: '10x - Rechazo: diez puntos consecutivos caen del mismo lado de la media',
        severity: 'rejection',
    },
];

export const getTrendDirection = (pendiente: number) => {
    if (pendiente > 0.05) return 'Ascendente';
    if (pendiente < -0.05) return 'Descendente';
    return 'Estable';
};

export const getMovingAverage = (points: _ControlAnalisisPoint[], windowSize = 3) =>
    points.map((_, index) => {
        const start = Math.max(0, index - windowSize + 1);
        const items = points.slice(start, index + 1);
        return items.reduce((acc, point) => acc + point.resultado, 0) / items.length;
    });

export const getShiftRuns = (points: _ControlAnalisisPoint[]) => {
    const runs: { start: number; end: number; side: 'up' | 'down' }[] = [];

    if (points.length === 0) return runs;

    let start = 0;
    let currentSide: 'up' | 'down' =
        points[0].resultado >= points[0].media ? 'up' : 'down';

    for (let index = 1; index < points.length; index++) {
        const side = points[index].resultado >= points[index].media ? 'up' : 'down';

        if (side !== currentSide) {
            if (index - start >= 8) {
                runs.push({ start, end: index - 1, side: currentSide });
            }
            start = index;
            currentSide = side;
        }
    }

    if (points.length - start >= 8) {
        runs.push({ start, end: points.length - 1, side: currentSide });
    }

    return runs;
};

export const getPrimaryRule = (point: _ControlAnalisisPoint) =>
    point.reglasVioladas.find((rule) => rule !== '1-2s') ?? point.reglasVioladas[0] ?? '';

export const getRuleCount = (points: _ControlAnalisisPoint[], ruleCode: string) =>
    points.filter((point) => point.reglasVioladas.includes(ruleCode)).length;
