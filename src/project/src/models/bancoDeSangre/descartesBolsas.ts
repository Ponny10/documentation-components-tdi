import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { _AlmacenBolsa, _AlmacenBolsaSearchParams } from './almacenBolsas';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

export type _DescarteBolsaDetalle = {
    descarteDetalleId: number;
    descarteFk: number;
    descarte: string;
    bolsaFk: number;
    bolsaClave: string;
    fragmentacionFk: number;
    componenteClave: number;
    componente: string;
    donadorNombre: string;
    fechaCaducidad: string;
    fechaExtraccion: string;
    grupoRhFk: GrupoRH;
    grupoRh: string;
    grupoSanguineoFk: GrupoSanguineo;
    grupoSanguineo: string;
    volumen: number;
    bolsaSegura: boolean;
    motivoSalidaFk: number;
    motivoSalida: string;
    check: boolean;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    usuarioModificoFk: number | null;
    usuarioModifico: string;
    fechaModifico: string | null;
};

export type _DescarteBolsa = {
    clave: string;
    descarteDetalle: _DescarteBolsaDetalle[];
    descarteId: number;
    detalles: _DescarteBolsaDetalle[];
    fechaCreo: string;
    fechaModifico: string | null;
    incinera: string;
    incineroFk: number;
    observaciones: string;
    responsable?: string;
    totalBolsas?: number;
    usuarioCreo: string;
    usuarioCreoFk: number;
    usuarioModifico: string;
    usuarioModificoFk: number | null;
};

export type _DescarteBolsaAvailableItem = {
    bolsaFk: number;
    fragmentacionFk: number | null;
    unidad: string;
    unidadMx?: string | null;
    componente: string;
    donador: string;
    idee?: string | null;
    grupoSanguineo?: string | null;
    grupoRh?: string | null;
    fechaCaducidad?: string | null;
    descripcion: string;
};

export type _DescarteBolsaDetalleForm = {
    bolsaFk: number;
    fragmentacionFk: number | null;
    motivoSalidaFk: string | number | '';
    unidad: string;
    unidadMx: string;
    componente: string;
    donador: string;
    fechaCaducidad: string;
};

export type _DescarteBolsaForm = {
    incineroFk: string | number | '';
    observaciones: string;
    detalles: _DescarteBolsaDetalleForm[];
};

export type _DescarteBolsaSearchResponse = {
    data: _DataCatalog<_DescarteBolsa>;
    metadata: null;
};

export type _DescarteBolsaState = {
    response: _DescarteBolsaSearchResponse;
    selected: _DescarteBolsa | null;
    saveSuccess: boolean;
};

export type _GuardarDescarteBolsasRequest = {
    observaciones: string;
    detalles: {
        fragmentacionFk: number;
        motivoSalidaFk: number;
    }[];
};

export type _DescarteBolsasAlmacenState = {
    response: _ResponseApiData<_AlmacenBolsa>;
    loading: boolean;
    error: string | null;
    params: _AlmacenBolsaSearchParams | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    motivoSalidaCombo: _ItemCatalog[];
    seleccionTemporal: _DescarteBolsaSeleccion[];
};

export type _DescarteBolsaSeleccion = {
    motivoSalidaId: number;
    fragmentacionId: number;
    bolsa: _AlmacenBolsa;
};
