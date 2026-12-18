const base = 'api/v1/privados/IngresoCreation';

export const ingresoCreation = {
    create: { v1: { method: 'POST', target: base } },
    update: { v1: { method: 'PUT', target: `${base}/{id}` } },
} as const;
