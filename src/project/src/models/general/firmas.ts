import type { _BaseCatalogResponse } from 'models/administracion/catalogos/baseCatalog';

export type _TipoReporteFirmas = 'historiaClinica' | 'ingreso';

export type _FirmasResponse = _BaseCatalogResponse & {
    ingresoFk: number;
    ingresoClave: string;
    reporteFk: number;
    reporteNombre: string;
    usuarioResponsableFk: number | null;
    usuarioResponsable: string | null;
    firmadoBlob: string;
    mimeType: string;
    fechaFirma: string;
    firmadoPorDonador: boolean;
    firmadoPorMedico: boolean;
    activa: boolean;
};

export type _FirmasState = {
    hasFirmaDonador: boolean;
    hasFirmaMedico: boolean;
    firmas: _FirmasResponse[];
    localFirmas: {
        donador: string | null;
        medico: string | null;
    };
    firmasLoading: boolean;
    firmasError: string | null;
};

export type _FirmaRequest = {
    Activa: boolean;
    Archivo: Blob;
    FechaFirma: string;
    IngresoFk: number;
};

export type _GuardarFirmasRequest = {
    donador?: _FirmaRequest;
    medico?: _FirmaRequest;
};
export type _FirmasQueryPayload = {
    ingresoFk: number;
    tipo: _TipoReporteFirmas;
};

export type _GuardarFirmasPayload = {
    firmasState: _FirmasState;
    ingresoFk: number;
    tipo: _TipoReporteFirmas;
};

export type _TipoFirmaIngreso = 'donador' | 'medico';

export type _SetLocalFirmaPayload = {
    tipo: _TipoFirmaIngreso;
    archivoBase64: string | null;
};

export type _ModalFirmasProps = {
    firmas: _FirmasResponse[];
    hasFirmaDonador: boolean;
    hasFirmaMedico: boolean;
    localFirmas: {
        donador: string | null;
        medico: string | null;
    };
    firmasLoading: boolean;
    firmasError: string | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (firma: _SetLocalFirmaPayload) => void;
};
