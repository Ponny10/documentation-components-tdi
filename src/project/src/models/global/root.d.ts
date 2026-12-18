declare module 'moment/dist/locale/es';
interface Window {
    Fingerprint: {
        SampleConverter: any;
        WebApi: new () => FingerprintWebApi;
        SampleFormat: {
            Intermediate: number;
            PngImage: number;
        };
        QualityCode: Record<number, string>;
        b64UrlTo64: (input: string) => string;
    };
}
type _RequestAPiProps = {
    data?: object;
    isLoading?: boolean;
    method: 'POST' | 'GET' | 'PUT' | 'DELETE' | 'PATCH';
    responseType?: 'json' | 'blob' | 'none';
    target: string;
    textLoading?: string;
    token?: string;
    skipAuthRefresh?: boolean;
};

type _ApiSuccess<T> = {
    data: T;
    success: true;
    message?: string;
    status?: number;
};

type _ApiError = {
    errors: _ApiErrorItem[];
    success: false;
};

type _ApiErrorItem = {
    code: string;
    field: string;
    message: string;
    type: string;
};

type _ResponseApi<T = unknown> = _ApiSuccess<T> | _ApiError;

interface _PaginationInfo {
    count: number;
    pages: number;
    currentPage: number;
    pageSize: number;
    next: string;
    prev: string;
}

type _DataCatalog<T> = {
    info: _PaginationInfo;
    results: T[];
};

type _DataCatalogWithChecked<T> = {
    info: _PaginationInfo;
    results: (T & { checked: boolean })[];
};

type _Metadata = {
    vista: {
        id: number;
        nombre: string;
    };
};

type _ResponseApiData<T> = {
    data: _DataCatalog<T>;
    metadata: _Metadata;
};

type _ResponseApiDataWithChecked<T> = {
    data: _DataCatalogWithChecked<T>;
    metadata: _Metadata;
};

type _RequestParamsSearch = _PageParamsBase & {
    busqueda: string;
};
type _PageParamsBase = {
    page: number;
    pageSize: number;
};
type _AdvancedParamsSearch<T> = _PageParamsBase & {
    params: T;
};
type _UpdateRequestCatalog<T> = T & { catalogItemId: number };

type _CatalogDependencies = {
    context: string;
    dependencies: string[];
};

type _CatalogValidationRequest = {
    context: string;
    catalogs: Record<string, Date?>;
};

type _CatalogValidationResponse = {
    context: string;
    missingDependencies: string[];
};

type _UpdateCatalogRequest = {
    context: string;
    catalogs: {
        [key: string]: string;
    } | null;
};

type _ItemCatalog = {
    id: number;
    descripcion: string;
    fk?: number;
};

type _CatalogEntry = {
    lastUpdated: Date;
    data: _ItemCatalog[];
};

type _CatalogApiResponse = {
    [key: string]: _CatalogEntry;
};
