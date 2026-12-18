import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Convenio = _BaseCatalog & {
    convenioId: number;
};
export type _ConvenioResponse = _BaseCatalogResponse & {
    convenioId: number;
};

export type _ConvenioRequest = {
    clave: string;
    descripcion: string;
};

export type _ConvenioState = _CatalogState<_Convenio> & {
    convenioCombo: _CatalogEntry | null;
};

export type _ModalConvenio = _ModalCatalog<_Convenio>;

export type _FormConvenioProps = _FormCatalogProps<_Convenio>;

export type _GetConvenioColumnsProps = _GetCatalogColumnsProps<_Convenio>;
