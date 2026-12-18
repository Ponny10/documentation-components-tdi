import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _ArticulosInsumo = _BaseCatalog & {
    articuloId: number;
    marca?: string | null;
    presentacion?: string | null;
    costo: number;
    activo: boolean;
    usarCaducidad: boolean;
    rendimiento?: number | null;
    unidad?: string | null;
    minimoExistencia?: number | null;
    minimoCaducidad?: number | null;
    cantidad?: number | null;
};

export type _ArticulosInsumoResponse = _BaseCatalogResponse & {
    articuloId: number;
    marca?: string | null;
    presentacion?: string | null;
    costo: number;
    activo: boolean;
    usarCaducidad: boolean;
    rendimiento?: number | null;
    unidad?: string | null;
    minimoExistencia?: number | null;
    minimoCaducidad?: number | null;
    cantidad?: number | null;
};

export type _ArticulosInsumoRequest = {
    clave: string;
    descripcion: string;
    marca?: string | null;
    presentacion?: string | null;
    costo: number;
    activo: boolean;
    usarCaducidad: boolean;
    rendimiento?: number | null;
    unidad?: string | null;
    minimoExistencia?: number | null;
    minimoCaducidad?: number | null;
    cantidad?: number | null;
};

export type _ArticulosInsumoState = _CatalogState<_ArticulosInsumo>;

export type _ModalArticulosInsumo = _ModalCatalog<_ArticulosInsumo>;

export type _FormArticulosInsumoProps = _FormCatalogProps<_ArticulosInsumo>;

export type _GetArticulosInsumoColumnsProps = _GetCatalogColumnsProps<_ArticulosInsumo>;
