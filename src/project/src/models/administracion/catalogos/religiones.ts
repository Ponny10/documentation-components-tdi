import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Religion = _BaseCatalog & {
    religionId: number;
};
export type _ReligionResponse = _BaseCatalogResponse & {
    religionId: number;
};

export type _ReligionRequest = {
    clave: string;
    descripcion: string;
};

export type _ReligionesState = _CatalogState<_Religion> & {
    religionesCombo: _CatalogEntry | null;
};

export type _ModalReligion = _ModalCatalog<_Religion>;

export type _FormReligionProps = _FormCatalogProps<_Religion>;

export type _GetReligionColumnsProps = _GetCatalogColumnsProps<_Religion>;
