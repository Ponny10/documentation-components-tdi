import type { _SchemaAnalito } from 'pages/administracion/catalogos/analito/schemaAnalito';
import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';
import type { _SchemaInterpretacionesTexto } from 'pages/administracion/catalogos/interpretacionesTexto/schemaInterpretacionesTexto';
import type { _SchemaInterpretacionesRango } from 'pages/administracion/catalogos/interpretacionesRango/schemaInterpretacionesRango';
import type { _ReglaInterpretacionRow } from './reglasInterpretaciones';
import type { _Analito, _AnalitoByIdForEstudio } from './analito';

export type _Estudio = _BaseCatalog & {
    estudioId: number;
    claveCpim: string;
    claveLoinc: string;
    seccionFk: number;
    indicacionFk: number;
    claveIntegradorFk: number;
    noVersion: number;
    activa?: string;
};

export type _EstudioResponse = _BaseCatalogResponse & {
    estudioId: number;
    claveCpim: string;
    claveLoinc: string;
    seccionFk: number;
    indicacionFk: number;
    claveIntegradorFk: number;
    noVersion: number;
    activa?: boolean;
};

export type _EstudioRequest = {
    estudio: {
        estudioId?: number;
        clave: string;
        claveCpim?: string;
        claveLoinc?: string;
        descripcion: string;
        seccionFk: number;
        indicacionFk: number;
        claveIntegradorFk: number;
    };
    analitos: {
        analito: Omit<_SchemaAnalito, 'estudioFk' | 'activo'>;
        reglas: {
            regla: _ReglasFormatForEstudio['regla'] & { analitoFk?: number };
            interpretacion: _ReglasFormatForEstudio['interpretacion'];
        }[];
    }[];
};

export type _EstudioState = _CatalogState<_Estudio> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    estudiosCombo: _CatalogEntry | null;
    selectedAnalito: _AnalitoByIdForEstudio | null;
    analitosOfSelectedEstudio: _AnalitoByIdForEstudio[];
    removedAnalitosReglasIds: number[];
    selectedEstudioId: number | null;
};

export type _ModalEstudio = _ModalCatalog<_Estudio>;

export type _FormEstudioProps = _FormCatalogProps<_Estudio> & {
    openAddModal: () => void;
    openShowModal: () => void;
};

export type _GetEstudioColumnsProps = _GetCatalogColumnsProps<_Estudio>;

export type _ImplicitAnalitoToCreate = {
    id: string;
    analito: Omit<_SchemaAnalito, 'estudioFk' | 'activo'>;
    reglas: _ReglasFormatForEstudio[];
};

export type _ReglasFormatForEstudio = {
    id: string;
    regla: {
        tipoEdadMedidaFk: number;
        edadMaxima: number;
        sexoFk: number;
        tipoMetodoInterpretacionesFk: number;
    };
    interpretacion: {
        tipoMetodoInterpretacionesFk: number;
        valorMinimoReferencia?: number | string;
        valorMaximoReferencia?: number | string;
        valorMinimoGrisReferencia?: number | string;
        valorMaximoGrisReferencia?: number | string;
        valorTextoReferencia?: string;
    };
};

export type _NestedKeyOf<T> = {
    [K in keyof T & string]: T[K] extends object ? `${K}` | `${K}.${_NestedKeyOf<T[K]>}` : `${K}`;
}[keyof T & string];
