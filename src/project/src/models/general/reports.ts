export type _ReportsAvailablesResponse = {
    total: number;
    reportes: _Reporte[];
};

export type _Reporte = {
    nombre: string;
};

export type _ImpresionResponse = {
    tiempo: string;
    datos: { impresas: string[]; noimpresas: string[] }[];
};

export type _ReprintLabelsIngresoRequest = {
    ingresoid: number;
    reportes: string[];
};

export type _ReprintLabelsDonadorRequest = {
    idBolsa: number;
    reportes: string[];
};
