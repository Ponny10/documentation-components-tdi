export type _ImpresionMultipleRequest = {
    desde: string;
    hasta: string;
    componentes: number[];
};

export type _ImpresionMultipleResponse = {
    componentes: {
        claveFragmentacion: string;
        claveComponente: string;
    }[];
};

export type _ImpresionMultipleLocalImpresionesResponse = {
    tiempo: string;
    datos: { impresas: string[]; noimpresas: string[] }[];
};

export type _ComponenteItem = {
    Id: number;
    ComponenteFk: number;
};

export type _ImpresionMultipleState = {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};
