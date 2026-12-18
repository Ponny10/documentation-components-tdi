export type ImpresoraConfigItem = {
    tipo: number;
    impresora: string;
};

export type _ConfiguracionImpresionesState = {
    impresoras: string[];
    config: ImpresoraConfigItem[];
    configDraft: ImpresoraConfigItem[];
};

export type _PrintObject = {
    reportes: {
        reporte: string;
        formula: string;
        datoimpresion: string;
    }[];
    reimpresion: boolean;
};
