const base = 'api/v1/privados/donador';

export const donador = {
    create: { v1: { method: 'POST', target: base } },
    update: { v1: { method: 'PUT', target: `${base}/{id}` } },
} as const;
