import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Documento = _BaseCatalog & {
    documentoId: number;
};

export type _DocumentoResponse = _BaseCatalogResponse & {
    documentoId: number;
};

export type _DocumentoRequest = {
    clave: string;
    descripcion: string;
};
export type _DocumentoState = _CatalogState<_Documento> & {
    documentosCombo: _CatalogEntry | null;
};

export type _GetDocumentoColumnsProps = _GetCatalogColumnsProps<_Documento>;

export type _ModalDocumento = _ModalCatalog<_Documento>;

export type _FormDocumentoProps = _FormCatalogProps<_Documento>;
