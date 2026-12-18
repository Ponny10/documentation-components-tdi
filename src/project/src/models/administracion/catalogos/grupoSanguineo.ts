import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _GrupoSanguineo = _BaseCatalog & {
    grupoSanguineoId: number;
};

export type _GrupoSanguineoResponse = _BaseCatalogResponse & {
    grupoSanguineoId: number;
};

export type _GrupoSanguineoRequest = {
    clave: string;
    descripcion: string;
};

export type _GrupoSanguineoState = _CatalogState<_GrupoSanguineo> & {
    grupoSanguineoCombo: _CatalogEntry | null;
};

export const GrupoSanguineo = {
    A: 1,
    A1: 2,
    A1B: 3,
    A2: 4,
    A2B: 5,
    AB: 6,
    B: 7,
    O: 8,
    EP: 9,
} as const;

export type GrupoSanguineo = (typeof GrupoSanguineo)[keyof typeof GrupoSanguineo];

export type _ModalGrupoSanguineo = _ModalCatalog<_GrupoSanguineo>;

export type _FormGrupoSanguineoProps = _FormCatalogProps<_GrupoSanguineo>;

export type _GetGrupoSanguineoColumnsProps = _GetCatalogColumnsProps<_GrupoSanguineo>;
