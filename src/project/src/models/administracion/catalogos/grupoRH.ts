import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _GrupoRH = _BaseCatalog & {
    grupoRhId: number;
};
export type _GrupoRHResponse = _BaseCatalogResponse & {
    grupoRhId: number;
};

export type _GrupoRHRequest = {
    clave: string;
    descripcion: string;
};
export type _GrupoRHState = _CatalogState<_GrupoRH> & {
    grupoRhCombo: _CatalogEntry | null;
};

export const GrupoRH = {
    EP: 1,
    Negativo: 2,
    Positivo: 3,
} as const;
export type GrupoRH = (typeof GrupoRH)[keyof typeof GrupoRH];

export type _ModalGrupoRH = _ModalCatalog<_GrupoRH>;

export type _FormGrupoRHProps = _FormCatalogProps<_GrupoRH>;

export type _GetGrupoRHColumnsProps = _GetCatalogColumnsProps<_GrupoRH>;
