import type {
    _BaseCatalog,
    _BaseCatalogResponse,
    _CatalogState,
    _FormCatalogProps,
    _GetCatalogColumnsProps,
    _ModalCatalog,
} from './baseCatalog';

export type _EquipoLIS = _BaseCatalog & {
    equipoLISId: number;
    correo: string;
    telefono: string;
    rutaManualPdf?: string;
    urlManualPdf: string;
    file?: File;
    noSerie: string;
    bitDatos: number;
    bitStop: string;
    handshaking: string;
    parReplace?: boolean;
    paridad: string;
    puerto: string;
    baudRate: number;
    activo?: boolean;
};

export type _EquipoLISResponse = _BaseCatalogResponse & {
    equipoLISId: number;
    correo: string;
    telefono: string;
    rutaManualPdf?: string;
    urlManualPdf: string;
    noSerie: string;
    bitDatos: number;
    bitStop: string;
    handshaking: string;
    parReplace: boolean;
    paridad: string;
    puerto: string;
    baudRate: number;
    activo: boolean;
};

export type _EquipoLISRequest = {
    clave: string;
    descripcion: string;
    correo: string;
    telefono: number;
    ManualPdf?: File;
    noSerie: string;
    bitDatos: number;
    bitStop: string;
    handshaking: string;
    parReplace?: boolean;
    paridad: string;
    puerto: string;
    baudRate: number;
    activo?: boolean;
};

export type _MantenimientoEquipoLISRequest = {
    fechaMantenimiento: string;
    equipoLISFk: number;
};

export type _MantenimientoEquipoLIS = _BaseCatalogResponse &
    _MantenimientoEquipoLISRequest & {
        mantenimientoEquipoLISId: number;
        diasRestantes: number;
        diasRestantesTexto: string;
        equipoLISClave: string;
    };

export type _EquipoLISDetalleResponse = _EquipoLISResponse & {
    mantenimientos: _MantenimientoEquipoLIS[];
};

export type _OperacionMantenimientoEquipoLIS = { equipoLISFk: number } & (
    | { tipo: 'consultar' }
    | { tipo: 'agregar'; fechaMantenimiento: string }
    | { tipo: 'eliminar'; mantenimientoEquipoLISId: number }
);

export type _MantenimientosEquipoLISState = {
    registros?: _MantenimientoEquipoLIS[];
    ocupado: boolean;
    errorConsulta: boolean;
    altas: number;
};

export type _EquipoState = _CatalogState<_EquipoLIS> & {
    catalogos: _CatalogDependencies | null;
    dependenciasCatalogos: _CatalogDependencies;
    dependenciasCatalogosValidation: _CatalogValidationResponse;
    equipoLISCombo: _CatalogEntry | null;
    loading: boolean;
    manualPdfDeleted: boolean;
    mantenimientosPorEquipo: Partial<Record<number, _MantenimientosEquipoLISState>>;
    proximosMantenimientos: {
        registros: _MantenimientoEquipoLIS[];
        estado: 'cargando' | 'listo' | 'error';
    };
};

export type _MantenimientosEquipoLISParams = {
    equipo: _EquipoLIS;
    solicitudId: string;
};

export type _ModalEquipo = _ModalCatalog<_EquipoLIS> & {
    abrirEnMantenimientos?: boolean;
};

export type _FormEquipoProps = _FormCatalogProps<_EquipoLIS>;

export type _GetEquipoColumnsProps = _GetCatalogColumnsProps<_EquipoLIS>;
