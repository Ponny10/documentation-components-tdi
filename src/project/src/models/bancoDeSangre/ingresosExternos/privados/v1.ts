import type { _GuardarIngresoExternoRequest } from '../../ingresosExternos';

type DetallePrivadoV1 = Omit<_GuardarIngresoExternoRequest['detalles'][number], 'idee'> & {
    idee?: never;
};

export type _GuardarIngresoExternoManualPrivadoV1Request = Omit<
    _GuardarIngresoExternoRequest,
    'detalles'
> & {
    detalles: DetallePrivadoV1[];
};

export type _GuardarIngresoExternoManualPrivadoV1Response = {
    ingresoExternoId: number;
    ingresoExternoClave: string;
    procesados: number;
    bolsas: {
        unidad: string;
        ingresoFk: number;
        ingresoClave: string;
        bolsaFk: number;
        bolsaClave: string;
        ordenesIngreso: number[];
        ordenesBolsa: number[];
        fragmentaciones: number[];
        detalles: number[];
        reservacionFk: number;
    }[];
};
