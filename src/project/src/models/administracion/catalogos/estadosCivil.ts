import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _EstadoCivil = _BaseCatalog & {
    estadoCivilId: number;
};

export type _EstadoCivilResponse = _BaseCatalogResponse & {
    estadoCivilId: number;
};

export type _EstadoCivilRequest = {
    clave: string;
    descripcion: string;
};

export type _EstadoCivilState = _CatalogState<_EstadoCivil> & {
    estadosCivilesCombo: _CatalogEntry | null;
};

export type _ModalEstadoCivil = _ModalCatalog<_EstadoCivil>;

export type _FormEstadoCivilProps = _FormCatalogProps<_EstadoCivil>;

export type _GetEstadoCivilColumnsProps = _GetCatalogColumnsProps<_EstadoCivil>;
