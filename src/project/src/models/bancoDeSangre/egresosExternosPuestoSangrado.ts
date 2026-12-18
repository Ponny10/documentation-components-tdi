export type _EgresoExternoPuestoSangradoDetalle = {
    egresoExternoPuestoSangradoDetalleId: number;
    bolsaFk: number;
    fragmentacionFk?: number | null;
    motivoSalidaFk?: number | null;
    motivoSalida?: string | null;
    unidad?: string | null;
    bolsa?: string | null;
    clave?: string | null;
    fragmentacion?: {
        clave?: string | null;
        bolsa?: string | null;
        componente?: string | null;
        donador?: string | null;
        volumen?: number | null;
        fechaCaducidad?: string | null;
        fechaExtraccion?: string | null;
    } | null;
    unidadMx?: string | null;
    componente?: string | null;
    donador?: string | null;
    volumen?: number | null;
    grupoSanguineo?: string | null;
    grupoRh?: string | null;
    fechaCaducidad?: string | null;
    fechaExtraccion?: string | null;
    fechaRegistro?: string | null;
    temperatura?: number | null;
};

export type _EgresoExternoPuestoSangrado = {
    egresoExternoPuestoSangradoId: number;
    clave: string;
    envia: string;
    unidadMedicaOrigenFk: number;
    unidadMedicaOrigen: string;
    unidadMedicaDestinoFk: number;
    unidadMedicaDestino: string;
    observaciones?: string | null;
    usuarioCreoFk: number;
    usuarioCreo: string;
    fechaCreo: string;
    totalUnidades: number;
    detalles: _EgresoExternoPuestoSangradoDetalle[];
};

export type _EgresoExternoPuestoSangradoUnidadDisponible = {
    bolsaFk: number;
    fragmentacionFk: number;
    bolsa?: string | null;
    unidad?: string | null;
    clave?: string | null;
    claveBolsa?: string | null;
    bolsaClave?: string | null;
    unidadMx?: string | null;
    componente: string;
    donador?: string | null;
    volumen?: number | null;
    grupoSanguineoFk?: number | null;
    grupoSanguineo?: string | null;
    grupoRhFk?: number | null;
    grupoRh?: string | null;
    fechaCaducidad?: string | null;
    fechaExtraccion?: string | null;
    fechaRegistro?: string | null;
    reactivo?: string | null;
    descripcion?: string | null;
};

export type _EgresoExternoPuestoSangradoDetalleForm = {
    bolsaFk: number;
    fragmentacionFk?: number | null;
    motivoSalidaFk: number | '';
    motivoSalida?: string | null;
    unidad: string;
    unidadMx?: string | null;
    componente: string;
    donador: string;
    volumen?: string;
    grupoSanguineoFk?: number | null;
    grupoSanguineo?: string | null;
    grupoRhFk?: number | null;
    grupoRh?: string | null;
    fechaCaducidad?: string | null;
    fechaExtraccion?: string | null;
    fechaRegistro?: string;
    reactivo?: string | null;
    temperatura?: string;
};

export type _EgresoExternoPuestoSangradoForm = {
    envia: string;
    unidadMedicaOrigenLabel: string;
    unidadMedicaDestinoFk: number | '';
    observaciones?: string;
    detalles: _EgresoExternoPuestoSangradoDetalleForm[];
};

export type _EgresoExternoPuestoSangradoSearchRequest = {
    busqueda: string;
    page: number;
    pageSize: number;
};

export type _EgresoExternoPuestoSangradoSearchResponse = {
    data: _DataCatalog<_EgresoExternoPuestoSangrado>;
};

export type _EgresoExternoPuestoSangradoSearchApiResponse =
    | _EgresoExternoPuestoSangradoSearchResponse
    | _ResponseApiData<_EgresoExternoPuestoSangrado>
    | _DataCatalog<_EgresoExternoPuestoSangrado>
    | {
          Data?: _DataCatalog<_EgresoExternoPuestoSangrado>;
          data?:
              | _DataCatalog<_EgresoExternoPuestoSangrado>
              | _ResponseApiData<_EgresoExternoPuestoSangrado>;
          metadata: _Metadata;
      };

export type _EgresoExternoPuestoSangradoCreateRequest = {
    envia: string;
    unidadMedicaOrigenFk: number;
    unidadMedicaDestinoFk: number;
    observaciones?: string | null;
    detalles: {
        bolsaFk: number;
        fragmentacionFk?: number | null;
        motivoSalidaFk: number;
        temperatura?: number | null;
    }[];
};

export type _EgresoExternoPuestoSangradoState = {
    availableUnits: _EgresoExternoPuestoSangradoUnidadDisponible[];
    combos: {
        unidadMedica: _ItemCatalog[];
        motivoSalida: _ItemCatalog[];
    };
    scannedUnit: _EgresoExternoPuestoSangradoUnidadDisponible | null;
    scannedUnitAt: number | null;
    savedEgresoId: number | null;
    selected: _EgresoExternoPuestoSangrado | null;
    savedAt: number | null;
    response: _ResponseApiData<_EgresoExternoPuestoSangrado>;
};
