import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';

export type _SearchTrazabilidadBolsaResponse = {
    grupoSanguineoFk: GrupoSanguineo;
    grupoRH: GrupoRH;
    nombreDonador: string;
    ingreso: string;
    tipoTransfusion: string;
    tipoTransfusionFk: number;
    fechaCreoBolsa: string;
};

export type _TrazabilidadFragmentacion = {
    bolsaClave: string;
    fragmentacionClave: string;
    componente: string;
    componenteClave: string;
    volumen: number;
    fechaFragmentacion: string;
};

export type _TrazabilidadComponente = {
    bajaClave: string;
    bolsaClave: string;
    fragmentacionClave: string;
    componente: string;
    motivo: string;
    responsable: string;
    volumen: number;
    fechaMovimiento: string | null;
};

export type _TrazabilidadTransfusion = {
    transfusionClave: string;
    bolsaClave: string;
    fragmentacionClave: string;
    componente: string;
    paciente: string;
    volumen: number;
    fechaTransfusion: string | null;
    responsable: string;
    estado: string;
};

export type _TrazabilidadSolicitudCompatibilidad = {
    compatibilidadId: number;
    solicitudClave: string;
    folioOrden: string;
    bolsaClave: string;
    fragmentacionClave: string;
    componente: string;
    volumen: number;
    transfundida: boolean;
    fechaCreo: string | null;
};

export type _TrazabilidadReservacion = {
    reservacionDetalleId: number;
    reservacionClave: string;
    bolsaClave: string;
    fragmentacionClave: string;
    componente: string;
    volumen: number;
    paciente: string;
    estado: string;
    fechaCaducidad: string | null;
    usuarioCreo: string;
    fechaCreo: string | null;
};

export type _TrazabilidadMovimiento = {
    bolsaClave: string;
    tipoMovimientoBolsaNombre: string;
    fragmentacionClave: string | null;
    componenteClave: string;
    analitoClave: string | null;
    analitoDescripcion: string | null;
    usuarioCreo: string;
    fechaCreo: string | null;
};

export type _TrazabilidadRequest = {
    apMaterno?: string;
    apPaterno?: string;
    bolsaClave?: number | null;
    nombreDonador?: string;
    page?: number;
    pageSize?: number;
};

export type _TrazabilidadBiometria = {
    folioOrden: string;
    ingreso: string | null;
    bolsaClave: string | null;
    fragmentacionClave: string | null;
    estudio: string | null;
    analito: string | null;
    resultado: string | null;
    interpretacion: string | null;
    referenciaTexto: string | null;
    minimo: number | null;
    maximo: number | null;
    minimoGris: number | null;
    maximoGris: number | null;
    unidad: string | null;
    colorHex: string;
    comentario: string | null;
    validado: boolean;
    usuarioValido: string | null;
    fechaValido: string | null;
    usuarioGeneraBolsa: string | null;
    fechaGeneraBolsa: string | null;
};

export type _TrazabilidadBiologiaMolecular = _TrazabilidadBiometria;
export type _TrazabilidadSerologia = _TrazabilidadBiometria;
export type _TrazabilidadGrupoABO = _TrazabilidadBiometria;
export type _TrazabilidadPruebasCruzadasEritrocitos = _TrazabilidadBiometria;

export const TRAZABILIDAD_TABS = [
    'Fragmentaciones',
    'Biometría',
    'Biología molecular',
    'Serología',
    'Grupo ABO directa inversa RH',
    'Pruebas cruzadas eritrocitos',
    'Componentes',
    'Transfusiones',
    'Solicitudes compatibilidad',
    'Reservaciones',
    'Movimientos',
] as const;

export type _TrazabilidadTab = (typeof TRAZABILIDAD_TABS)[number];

export type _TrazabilidadBolsasState = {
    tabActivo: _TrazabilidadTab;
    searchBolsaProps: _TrazabilidadRequest | null;
    predonador: _SearchTrazabilidadBolsaResponse | null;
    loading: boolean;
    fragmentaciones: {
        response: _ResponseApiData<_TrazabilidadFragmentacion> | null;
        loading: boolean;
    };
    biologiaMolecular: {
        response: _ResponseApiData<_TrazabilidadBiologiaMolecular> | null;
        loading: boolean;
    };
    biometria: {
        response: _ResponseApiData<_TrazabilidadBiometria> | null;
        loading: boolean;
    };
    serologia: {
        response: _ResponseApiData<_TrazabilidadSerologia> | null;
        loading: boolean;
    };
    grupoABO: {
        response: _ResponseApiData<_TrazabilidadGrupoABO> | null;
        loading: boolean;
    };
    pruebasCruzadasEritrocitos: {
        response: _ResponseApiData<_TrazabilidadPruebasCruzadasEritrocitos> | null;
        loading: boolean;
    };
    componentes: {
        response: _ResponseApiData<_TrazabilidadComponente> | null;
        loading: boolean;
    };
    transfusiones: {
        response: _ResponseApiData<_TrazabilidadTransfusion> | null;
        loading: boolean;
    };
    solicitudesCompatibilidad: {
        response: _ResponseApiData<_TrazabilidadSolicitudCompatibilidad> | null;
        loading: boolean;
    };
    reservaciones: {
        response: _ResponseApiData<_TrazabilidadReservacion> | null;
        loading: boolean;
    };
    movimientos: {
        response: _ResponseApiData<_TrazabilidadMovimiento> | null;
        loading: boolean;
    };
};
