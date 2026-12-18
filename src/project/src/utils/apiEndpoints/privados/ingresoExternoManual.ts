export const ingresoExternoManual = {
    batch: {
        v1: {
            method: 'POST',
            target: 'api/v1/privados/IngresosExternosManualesOrchestador/Batch',
        },
    },
} as const;
