import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _GrupoResultadoReferencia = _BaseCatalog & {
    grupoResultadoReferenciasId: number;
};

export type _GrupoResultadoReferenciaResponse = _BaseCatalogResponse & {
    grupoResultadoReferenciasId: number;
};

export type _GrupoResultadoReferenciaRequest = {
    descripcion: string;
};

export type _GrupoResultadoReferenciaState = _CatalogState<_GrupoResultadoReferencia> & {
    grupoResultadoReferenciasCombo: _CatalogEntry | null;
};
export type _ModalGrupoResultadoReferencia = _ModalCatalog<_GrupoResultadoReferencia>;

export type _FormGrupoResultadoReferenciaProps = _FormCatalogProps<_GrupoResultadoReferencia>;

export type _GetGrupoResultadoReferenciaColumnsProps =
    _GetCatalogColumnsProps<_GrupoResultadoReferencia>;
