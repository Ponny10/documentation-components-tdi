import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Componente = _BaseCatalog & {
    activo?: string;
    check?: string;
    claveAlterna: string;
    componenteId: number;
    densidad: number;
    densidadUnidadMedida: string;
    diasConservacion: number;
    idDensidadUnidadMedida: number;
    idPesoUnidadMedida: number;
    idTemperaturaUnidadMedida: number;
    idVolumenUnidadMedida: number;
    pesoBolsaVacia: number;
    pesoUnidadMedida: string;
    temperaturaMaxima: number;
    temperaturaMinima: number;
    temperaturaUnidadMedida: string;
    volumenIdeal: number;
    volumenMaximo: number;
    volumenMinimo: number;
    volumenUnidadMedida: string;
};

export type _ComponenteResponse = _BaseCatalogResponse & {
    activo?: boolean;
    check?: boolean;
    claveAlterna: string;
    componenteId: number;
    densidad: number;
    densidadUnidadMedida: string;
    densidadUnidadMedidaFk: number;
    diasConservacion: number;
    pesoBolsaVacia: number;
    pesoUnidadMedida: string;
    pesoUnidadMedidaFk: number;
    temperaturaMaxima: number;
    temperaturaMinima: number;
    temperaturaUnidadMedida: string;
    temperaturaUnidadMedidaFk: number;
    volumenIdeal: number;
    volumenMaximo: number;
    volumenMinimo: number;
    volumenUnidadMedida: string;
    volumenUnidadMedidaFk: number;
};

export type _ComponenteRequest = {
    activo: boolean;
    check: boolean;
    clave: string;
    claveAlterna?: string;
    densidad: number | null | undefined;
    descripcion: string;
    diasConservacion?: number | null;
    pesoBolsaVacia: number | null | undefined;
    temperaturaMaxima: number | null | undefined;
    temperaturaMinima: number | null | undefined;
    volumenIdeal: number | null | undefined;
    volumenMaximo: number | null | undefined;
    volumenMinimo: number | null | undefined;
    densidadUnidadMedidaFk: number;
    pesoUnidadMedidaFk: number;
    temperaturaUnidadMedidaFk: number;
    volumenUnidadMedidaFk: number;
};

export type _ComponenteState = _CatalogState<_Componente> & {
    catalogos: _CatalogDependencies | null;
    compatibilidades: _ComponenteCompatibilidad[];
    compatibilidadesLoading: boolean;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    componentes: _CatalogEntry | null;
    grupoSanguinio: _ItemCatalog[];
};
export type _ModalComponente = _ModalCatalog<_Componente>;

export type _FormComponenteProps = _FormCatalogProps<_Componente>;

export type _GetComponenteColumnsProps = _GetCatalogColumnsProps<_Componente>;

export type _TipoCompatibilidadComponente = 'receptor' | 'disponente';

export type _ComponenteCompatibilidad = {
    componenteCompatibilidadId: number;
    componenteFk: number;
    componente: string;
    grupoSanguineoReceptorFk: number;
    grupoSanguineoReceptor: string;
    grupoRhReceptorFk: number;
    grupoRhReceptor: string;
    grupoSanguineoDisponenteFk: number;
    grupoSanguineoDisponente: string;
    grupoRhDisponenteFk: number;
    grupoRhDisponente: string;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _RequestCompatibilidad = {
    componenteFk: number;
    grupoSanguineoReceptorFk: number;
    grupoRhReceptorFk: number;
    grupoSanguineoDisponenteFk: number;
    grupoRhDisponenteFk: number;
};

export type _DeleteCompatibilidadRequest = {
    id: number;
    componenteFk: number;
};
