import type { _OrderColumns } from 'models/administracion/catalogos/baseCatalog';
import type { _AlmacenBolsa, _AlmacenBolsaSearchResponse } from './almacenBolsas';

export interface _EgresoExternoSearch {
    busqueda: string;
    page: number;
    pageSize: number;
}

export interface _DeleteEgresoExternoRequest {
    busqueda?: string;
    id: number;
}

export interface _EgresoExternoBolsasState {
    response: _AlmacenBolsaSearchResponse;
    loading: boolean;
    selectedBags: _EgresoExternoBolsaSeleccionada[];
}

export type _EgresoExternoBolsaSeleccionada = _AlmacenBolsa & {
    temperatura: number | '';
};

export interface _EgresoExternoResponse {
    clave: string;
    detalles: _DetalleResponse[];
    egresoExternoId: number;
    fechaCreo: string;
    fechaModifico: string;
    motivo: string;
    paciente: string;
    pacienteFk: number;
    publico: boolean;
    tipoEnvio: string;
    tipoEnvioFk: number;
    tipoTransporte: string;
    tipoTransporteFk: number;
    totalDetalles: number;
    transporteComentario: string;
    transporteNombre: string;
    unidadMedicaDestino: string;
    unidadMedicaDestinoFk: number;
    unidadMedicaOrigen: string;
    unidadMedicaOrigenFk: number;
    usuarioCreo: string;
    usuarioCreoFk: number;
    usuarioEnviaFk: number;
    usuarioModifico: string;
    usuarioModificoFk: number;
}

export interface _DetalleResponse {
    bolsa: string;
    componente: string;
    egresoExterno: string;
    egresoExternoDetalleId: number;
    egresoExternoFk: number;
    fechaCreo: string;
    fechaModifico: string;
    fragmentacion: string;
    fragmentacionFk: number;
    temperatura: number;
    usuarioCreo: string;
    usuarioCreoFk: number;
    usuarioModifico: string;
    usuarioModificoFk: number;
}

export interface _EgresoExternoColumnsProps {
    orderColumns: _OrderColumns[];
    onDelete: (egreso: _EgresoExternoResponse) => void;
    onView: (egreso: _EgresoExternoResponse) => void;
}

export interface _EgresoExternoRequest {
    unidadMedicaOrigenFk: number;
    unidadMedicaDestinoFk: number;
    tipoEnvioFk: number;
    pacienteFk: number | null;
    tipoTransporteFk: number;
    transporteComentario: string;
    transporteNombre: string;
    motivo: string;
    publico: boolean;
    detalles: _DetalleEgresoExterno[];
}

export interface _DetalleEgresoExterno {
    fragmentacionFk: number;
    temperatura: number;
}

export interface _EgresoExternoState {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    loadingEgresosExternos: boolean;
    orderColumns: _OrderColumns[];
    response: _ResponseApiData<_EgresoExternoResponse>;
    bolsas: _EgresoExternoBolsasState;
    createSuccess: boolean;
    selectedEgreso: _EgresoExternoResponse | null;
    loadingEgreso: boolean;
}
