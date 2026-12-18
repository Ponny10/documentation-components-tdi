import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _TipoUsoTerapeutico = _BaseCatalog & {
    tipoUsoTerapeuticoId: number;
};

export type _TipoUsoTerapeuticoResponse = _BaseCatalogResponse & {
    tipoUsoTerapeuticoId: number;
};

export type _TipoUsoTerapeuticoRequest = {
    clave: string;
    descripcion: string;
};

export type _TipoUsoTerapeuticoState = _CatalogState<_TipoUsoTerapeutico> & {
    tipoUsoTerapeuticoCombo: _CatalogEntry | null;
};

export type _ModalTipoUsoTerapeutico = _ModalCatalog<_TipoUsoTerapeutico>;

export type _FormTipoUsoTerapeuticoProps = _FormCatalogProps<_TipoUsoTerapeutico>;

export type _GetTipoUsoTerapeuticoColumnsProps = _GetCatalogColumnsProps<_TipoUsoTerapeutico>;
