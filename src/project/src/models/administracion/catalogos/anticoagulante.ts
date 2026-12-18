import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
    _OrderColumns,
} from './baseCatalog';

export type _Anticoagulante = _BaseCatalog & {
    anticoagulanteId: number;
    dias: number;
};

export type _AnticoagulanteResponse = _BaseCatalogResponse & {
    anticoagulanteId: number;
    dias: number;
};

export type _AnticoagulanteRequest = {
    clave: string;
    descripcion: string;
    dias?: number;
};

export type _AnticoagulanteState = _CatalogState<_Anticoagulante> & {
    anticoagulanteCombo: _CatalogEntry | null;
};

export type _ModalAnticoagulante = _ModalCatalog<_Anticoagulante>;

export type _FormAnticoagulanteProps = _FormCatalogProps<_Anticoagulante>;

export type _GetAnticoagulanteColumnsProps = _GetCatalogColumnsProps<_Anticoagulante>;
