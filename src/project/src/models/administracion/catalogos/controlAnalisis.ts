export type _ControlAnalisisMode = 'westgard' | 'trending' | 'shift';

export type _ControlAnalisisFilters = {
    controlId: number;
    lote: string;
    codigoExamen: string;
    fechaInicio: string | null;
    fechaFin: string | null;
};

export type _ControlAnalisisPoint = {
    resultadoCalidadId: number;
    controlId: number;
    codigoId: number;
    control: string;
    lote: string;
    codigoExamen: string;
    descripcionExamen: string;
    nivel: number;
    fecha: string;
    resultado: number;
    media: number;
    desviacion: number;
    zScore: number;
    tieneAlerta: boolean;
    tieneAdvertencia: boolean;
    tieneRechazo: boolean;
    reglasVioladas: string[];
};

export type _ControlAnalisisSummary = {
    mediaObjetivo: number;
    desviacionObjetivo: number;
    mediaResultados: number;
    minimo: number;
    maximo: number;
    pendienteTendencia: number;
    totalResultados: number;
    totalAlertas: number;
    totalAdvertencias: number;
    totalRechazos: number;
    configuracionIncompleta: boolean;
    mensajeConfiguracion: string;
    reglasDetectadas: Record<string, number>;
};

export type _ControlAnalisisResponse = {
    resumen: _ControlAnalisisSummary;
    puntos: _ControlAnalisisPoint[];
};

export type _ControlAnalisisModeState = {
    data: _ControlAnalisisResponse | null;
    filters: _ControlAnalisisFilters;
    loading: boolean;
};

export type _ControlAnalisisState = Record<_ControlAnalisisMode, _ControlAnalisisModeState>;

export type _ControlAnalisisRequest = {
    mode: _ControlAnalisisMode;
    filters: _ControlAnalisisFilters;
};
