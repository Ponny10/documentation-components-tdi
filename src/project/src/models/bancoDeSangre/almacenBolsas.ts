import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';

export type _AlmacenBolsa = {
    fragmentacionId?: number | null;
    referenciaId?: number | null;
    tipoRegistro?: string | null;
    tipoFragmentacionFk?: number | null;
    tipoFragmentacionClave?: string | null;
    tipoFragmentacionDescripcion?: string | null;
    clave?: string | null;
    bolsaClave?: string | null;
    ingresoClave?: string | null;
    ingresoFk?: number | null;
    donador?: string | null;
    paciente?: string | null;
    pacienteIngreso?: string | null;
    pacienteReservacion?: string | null;
    reservacionFk?: number | null;
    estatusReservacionFk?: number | null;
    estatusReservacion?: string | null;
    grupoSanguineoFk?: number | null;
    grupoRhFk?: number | null;
    grupoSanguineoDonadorFk?: number | null;
    grupoRHDonadorFk?: number | null;
    componenteFk?: number | null;
    claveComponente?: string | null;
    componente?: string | null;
    abo?: string | null;
    volumen?: number | null;
    fechaFragmentacion?: string | null;
    fechaCreacionBolsa?: string | null;
    fechaCaducidad?: string | null;
    isCaducado?: boolean | null;
    estatusFragmentacionFk?: number | null;
    estatusClave?: string | null;
    estatus?: string | null;
    bolsaSegura?: boolean | null;
    observacion?: string | null;
};

export const ALMACEN_BOLSA_COLUMN_FIELDS: (keyof _AlmacenBolsa)[] = [
    'referenciaId',
    'tipoRegistro',
    'tipoFragmentacionFk',
    'tipoFragmentacionClave',
    'tipoFragmentacionDescripcion',
    'clave',
    'bolsaClave',
    'ingresoClave',
    'ingresoFk',
    'donador',
    'paciente',
    'pacienteIngreso',
    'pacienteReservacion',
    'reservacionFk',
    'estatusReservacionFk',
    'estatusReservacion',
    'grupoSanguineoFk',
    'grupoRhFk',
    'grupoSanguineoDonadorFk',
    'grupoRHDonadorFk',
    'componenteFk',
    'claveComponente',
    'componente',
    'abo',
    'volumen',
    'fechaFragmentacion',
    'fechaCreacionBolsa',
    'fechaCaducidad',
    'isCaducado',
    'estatusFragmentacionFk',
    'estatusClave',
    'estatus',
    'bolsaSegura',
    'observacion',
];

export type _AlmacenBolsaSearchFilters = {
    Estatus?: string[];
    TipoFragmentacionFk?: number;
    ComponenteFk?: number[];
    BolsaSegura?: boolean;
    IsCaducado?: boolean;
    BolsaClave?: string;
    Donador?: string;
    GrupoSanguineoFk?: number;
    GrupoRhFk?: number;
    Busqueda?: string;
    HasExternalSearch?: boolean;
    EstatusFragmentacionId?: number;
};

export type _AlmacenBolsaSummaryFilters = {
    Almacen?: boolean;
    Estatus?: string[];
    Busqueda?: string;
    TipoFragmentacionFk?: number;
    ComponenteFk?: number[];
    BolsaSegura?: boolean;
    IsCaducado?: boolean;
    BolsaClave?: string;
    Donador?: string;
    GrupoSanguineoFk?: number;
    GrupoRhFk?: number;
};

export type _AlmacenBolsaSearchParams = _AlmacenBolsaSearchFilters & {
    almacen: true;
    page: number;
    pageSize: number;
};

export type _AlmacenBolsaSearchResponse = _ResponseApiData<_AlmacenBolsa>;

export type _AlmacenBolsaGroupCount = {
    grupoSanguineo: string;
    grupoSanguineoFk: number;
    grupoRh: string;
    grupoRhFk: number;
    cantidad: number;
};

export type _AlmacenBolsaComponentCount = {
    componenteFk: number;
    componenteClave: string;
    componente: string;
    cantidad: number;
};

export type _AlmacenBolsasSummary = {
    conteoGrupoSanguineo: _AlmacenBolsaGroupCount[];
    conteoComponentes: _AlmacenBolsaComponentCount[];
};

export type _AlmacenBolsasSearchBundle = {
    response: _AlmacenBolsaSearchResponse;
    summary: _AlmacenBolsasSummary;
};

export type _AlmacenBolsasState = {
    response: _AlmacenBolsaSearchResponse;
    summary: _AlmacenBolsasSummary | null;
    loading: boolean;
    error: string | null;
    preferencesLoading: boolean;
    preferencesError: string | null;
    orderColumns: _OrderColumns[];
    vistaId: number | null;
    params: _AlmacenBolsaSearchParams | null;
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
};
