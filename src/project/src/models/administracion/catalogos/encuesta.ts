import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';
import type {
    _EncuestaSeccionCompleteResponse,
    _Seccion,
    _SeccionQuestion,
} from './encuestaSeccion';

export type _Encuesta = _BaseCatalog & {
    encuestaId: number;
    nombre: string;
    descripcion: string;
    unidadMedicaFk: number;
    unidadMedica: string;
};

export type _EncuestaResponse = _BaseCatalogResponse & {
    encuestaId: number;
    nombre: string;
    descripcion: string;
    unidadMedicaFk: number;
    unidadMedica: string;
};

export type _EncuestaRequest = {
    nombre: string;
    descripcion: string;
    unidadMedicaFk?: number;
};

export type _EncuestaState = _CatalogState<_Encuesta> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    encuestaCombo: _CatalogEntry | null;
    isEncuestaInnerCRUDOpen: boolean;
    readOnlyModalEncuestaIneerCRUD: boolean;
    seccionesAgregadas: _Seccion[];
    selectedEncuesta: {
        encuestaId: number;
        name: string;
        descripcion: string;
        encuestaVersionActual: number;
    } | null;
    selectedSeccionId: number | string | null;
    selectedQuestion: _SeccionQuestion;
};

export type _EncuestaCompleteResponse = {
    encuestaId: number;
    nombreEncuesta: string;
    descripcion: string;
    encuestaVersionActual: number;
    secciones: _EncuestaSeccionCompleteResponse[];
};

export type _EncuestaCompleteMapped = {
    selectedEncuesta: {
        encuestaId: number;
        name: string;
        descripcion: string;
        encuestaVersionActual: number;
    };
    seccionesAgregadas: _Seccion[];
};

export type _ModalEncuesta = _ModalCatalog<_Encuesta>;

export type _FormEncuestaProps = _FormCatalogProps<_Encuesta>;

export type _GetEncuestaColumnsProps = _GetCatalogColumnsProps<_Encuesta>;
