import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _Especialidad = _BaseCatalog & {
    especialidadId: number;
};

export type _EspecialidadesResponse = _BaseCatalogResponse & {
    especialidadId: number;
};

export type _EspecialidadesRequest = {
    clave: string;
    descripcion: string;
};

export type _EspecialidadState = _CatalogState<_Especialidad> & {
    especialidadesCombo: _CatalogEntry | null;
};

export type _ModalEspecialidad = _ModalCatalog<_Especialidad>;

export type _FormEspecialidadProps = _FormCatalogProps<_Especialidad>;

export type _GetEspecialidadColumnsProps = _GetCatalogColumnsProps<_Especialidad>;
