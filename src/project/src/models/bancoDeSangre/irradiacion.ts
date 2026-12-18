export type _IrradiacionUnidad = {
    unidadId: string;
    fragmentacionFk?: number | null;
    componente: string;
    descripcionComponente: string;
    estatus: string;
    proceso: string;
    fechaFragmentacion: string | null;
    fechaCaducidad: string | null;
    volumen: number;
    seleccionada: boolean;
    vigente: boolean;
};

export type _IrradiacionUnidadResponse = Omit<_IrradiacionUnidad, 'seleccionada'>;

export type _IrradiacionBusquedaResponse = {
    donador: string;
    unidades: _IrradiacionUnidadResponse[];
};

export type _ProcesarIrradiacionRequest = {
    procedimientoFk: number;
    revertirProceso: boolean;
    unidades: {
        unidadId: string;
        fragmentacionFk?: number | null;
        vigente: boolean;
    }[];
};

export type _IrradiacionState = {
    donador: string;
    unidades: _IrradiacionUnidad[];
};
