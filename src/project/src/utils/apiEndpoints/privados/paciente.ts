const base = 'api/v1/privados/paciente';
const byId = `${base}/{id}`;

export const paciente = {
    getById: { v1: { method: 'GET', target: byId } },
    update: { v1: { method: 'PUT', target: byId } },
    delete: { v1: { method: 'DELETE', target: byId } },
    create: { v1: { method: 'POST', target: base } },
    list: { v1: { method: 'GET', target: base } },
    searchAdvanced: { v1: { method: 'GET', target: `${base}/Search/Advanced` } },
    search: { v1: { method: 'GET', target: `${base}/Search` } },
    getOrCreateBatch: { v1: { method: 'POST', target: `${base}/GetOrCreateBatch` } },
    externalImport: { v1: { method: 'GET', target: `${base}/External/Importacion/Paciente` } },
    combo: { v1: { method: 'GET', target: `${base}/Combo` } },
    comboById: { v1: { method: 'GET', target: `${base}/Combo/{id}` } },
} as const;
