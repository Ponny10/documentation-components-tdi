import type { _BaseCatalogResponse } from 'models/administracion/catalogos/baseCatalog';
import type { GrupoRH } from 'models/administracion/catalogos/grupoRH';
import type { GrupoSanguineo } from 'models/administracion/catalogos/grupoSanguineo';
import type { DisponibilidadClave, DisponibilidadType } from 'src/utils/constants';

export type _Fragmentacion = {
    fragmentacionId: number;
    bolsaFk: number;
    bolsa: string;
    componenteFk: number;
    componente: string;
    volumen: number;
    anticoagulanteFk: number;
    anticoagulante: string;
    almacen: boolean;
    externo: boolean;
    puestoSangrado: boolean;
    estatusFragmentacionFk: number;
    estatusFragmentacion: string;
    check: boolean;
    fechaCaducidad: string;
    procedimientoFk: number;
    procedimiento: string;
    tipoFragmentacionFk: number;
    tipoFragmentacion: string;
};

export type _FragmentacionResponse = _BaseCatalogResponse & {
    fragmentacionId: number;
    bolsaFk: number;
    bolsa: string;
    componenteFk: number;
    componente: string;
    volumen: number;
    anticoagulanteFk: number;
    anticoagulante: string;
    almacen: boolean;
    externo: boolean;
    puestoSangrado: boolean;
    estatusFragmentacionFk: number;
    estatusFragmentacion: string;
    check: boolean;
    fechaCaducidad: string;
    procedimientoFk: number;
    procedimiento: string;
    tipoFragmentacionFk: number;
    tipoFragmentacion: string;
};

export type _BolsaFraccionamiento = {
    bolsaClave: string;
    fechaExt: string;
    donadorFk: string;
    donador: string;
    disponibilidad: DisponibilidadClave;
    disponibilidadId: DisponibilidadType;
    componente: _ComponenteFraccionamiento[];
    fragmentada?: boolean; // true solo si se fragmentó en el front
};

export type _ComponenteFraccionamiento = {
    componenteId: string;
    componenteClave: string;
    componenteDescripcion: string;
    anticuagulanteId: number;
    anticuagulante: string;
    volumen: string;
    fechaCaducidad: string;
    componenteFk?: number; // id numérico, solo para enviarlo al guardar
};

export type _FragmentacionComponenteItem = {
    id: number;
    descripcion: string;
};

export type _ComponenteUI = _FragmentacionComponenteItem & {
    checked: boolean;
};

export type _FragmentacionCompatibilidadBolsaRequest = {
    bolsaAnalizada: {
        bolsaClave: string;
        componenteClave: string;
    };
    paciente: {
        pacienteFk: number;
        grupoSanguineoFk: number;
        grupoRHFk: number;
    };
};

export type _FragmentacionCompatibilidadBolsaResponse = {
    bolsaAnalizada: {
        fragmentacionFk: number;
        grupoSanguineoFk: GrupoSanguineo;
        grupoRHFk: GrupoRH;
        fechaCaducidad: string;
    };
    estaDisponible: true;
    errors: _ApiError;
};

export type _FragmentacionCrearPorFolioRequest = {
    fragmentaciones: {
        folio: string;
        componentes: {
            componenteId: number;
            volumen: number;
        }[];
    }[];
};

export type _FragmentacionRevertirPorFolioRequest = {
    folio: string;
};

export type _FragmentacionDevolucionesBuscarBolsasRequest = {
    bolsaClave: string;
};

export type _FragmentacionDevolucionesBuscarBolsasResponse = {
    donador: string;
    extraccion: string;
    grupoSanguineoFk: GrupoSanguineo;
    grupoRh: GrupoRH;
    fragmentacionesTransfundidas: {
        fragmentacionId: number;
        bolsaClave: string;
        componenteFk: number;
        componente: string;
        fechaCaducidad: string;
        volumen: number;
    }[];
};

export type _FragmentacionTransfusionesBuscarBolsasRequest = {
    bolsaClave: string;
    componente: string;
    solicitudFk: number;
};

export type _FragmentacionTransfusionesBuscarBolsasResponse = {
    fragmentacionFk: number;
    componente: string;
    componenteFk: number;
    donador: string;
    fechaCaducidad: string;
};

export type _FragmentacionState = {
    componentes: _FragmentacionComponenteItem[];
    selectedComponentIds: (number | string)[];
    bolsas: _BolsaFraccionamiento[];
    bolsasBD: _BolsaFraccionamiento[];
    foliosBolsas: { Folio: number }[];
    rangeFrom: string;
    rangeTo: string;
    loading: _FragmentacionLoading;
};

export type _FragmentacionLoading = {
    fragmentar: boolean;
    guardar: boolean;
    revertirBolsa: string[]; // folios en proceso
    pasarAAlmacen: string[]; // folios en proceso
    buscar: boolean;
    componentes: boolean;
};
