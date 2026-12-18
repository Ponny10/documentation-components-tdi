import type {
    _EgresoExternoPuestoSangrado,
    _EgresoExternoPuestoSangradoDetalleForm,
    _EgresoExternoPuestoSangradoForm,
    _EgresoExternoPuestoSangradoUnidadDisponible,
} from 'models/bancoDeSangre/egresosExternosPuestoSangrado';

export const MOTIVO_SALIDA_CONCENTRADOR = 'Envío a Concentrador';

export const emptyUnidadPuestoSangrado = (): _EgresoExternoPuestoSangradoDetalleForm => ({
    bolsaFk: 0,
    fragmentacionFk: null,
    motivoSalidaFk: '',
    motivoSalida: '',
    unidad: '',
    unidadMx: '',
    componente: '',
    donador: '',
    volumen: '',
    grupoSanguineoFk: null,
    grupoSanguineo: '',
    grupoRhFk: null,
    grupoRh: '',
    fechaCaducidad: '',
    fechaExtraccion: '',
    fechaRegistro: '',
    reactivo: '',
    temperatura: '',
});

export const formatDatePuestoSangrado = (value?: string | null) => {
    if (!value) return '';
    return new Date(value).toLocaleDateString('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
};

export const getUnidadPuestoSangradoKey = (
    unidad: Pick<
        _EgresoExternoPuestoSangradoDetalleForm | _EgresoExternoPuestoSangradoUnidadDisponible,
        'bolsaFk' | 'fragmentacionFk'
    >,
) => `${unidad.bolsaFk}|${unidad.fragmentacionFk ?? ''}`;

export const getClaveBolsaPuestoSangrado = (
    unidad: {
        bolsa?: string | null;
        bolsaClave?: string | null;
        claveBolsa?: string | null;
        clave?: string | null;
        unidad?: string | null;
        fragmentacion?: {
            bolsa?: string | null;
            clave?: string | null;
        } | null;
    },
) =>
    unidad.bolsa ??
    unidad.fragmentacion?.bolsa ??
    unidad.bolsaClave ??
    unidad.claveBolsa ??
    unidad.clave ??
    unidad.fragmentacion?.clave ??
    unidad.unidad ??
    '';

export const getComponentePuestoSangrado = (componente?: string | null) =>
    componente?.toLocaleUpperCase() === 'BOLSA DE SANGRE' ? 'Sangre Total' : (componente ?? '');

export const mapUnidadDisponibleToForm = (
    unidad: _EgresoExternoPuestoSangradoUnidadDisponible,
): _EgresoExternoPuestoSangradoDetalleForm => ({
    bolsaFk: unidad.bolsaFk,
    fragmentacionFk: unidad.fragmentacionFk,
    motivoSalidaFk: '',
    motivoSalida: '',
    unidad: getClaveBolsaPuestoSangrado(unidad),
    unidadMx: unidad.unidadMx ?? '',
    componente: getComponentePuestoSangrado(unidad.componente),
    donador: unidad.donador ?? '',
    volumen: unidad.volumen === null || unidad.volumen === undefined ? '' : String(unidad.volumen),
    grupoSanguineoFk: unidad.grupoSanguineoFk ?? null,
    grupoSanguineo: unidad.grupoSanguineo ?? '',
    grupoRhFk: unidad.grupoRhFk ?? null,
    grupoRh: unidad.grupoRh ?? '',
    fechaCaducidad: unidad.fechaCaducidad ?? '',
    fechaExtraccion: unidad.fechaExtraccion ?? '',
    fechaRegistro: unidad.fechaRegistro ?? '',
    reactivo: unidad.reactivo ?? '',
    temperatura: '',
});

export const mapEgresoPuestoSangradoToForm = (
    egreso: _EgresoExternoPuestoSangrado,
): _EgresoExternoPuestoSangradoForm => ({
    envia: egreso.usuarioCreo,
    unidadMedicaOrigenLabel: egreso.unidadMedicaOrigen,
    unidadMedicaDestinoFk: egreso.unidadMedicaDestinoFk,
    observaciones: egreso.observaciones ?? '',
    detalles: egreso.detalles.map((detalle) => ({
        bolsaFk: detalle.bolsaFk,
        fragmentacionFk: detalle.fragmentacionFk ?? null,
        motivoSalidaFk: detalle.motivoSalidaFk ?? '',
        motivoSalida: detalle.motivoSalida ?? '',
        unidad: getClaveBolsaPuestoSangrado(detalle),
        unidadMx: detalle.unidadMx ?? '',
        componente: getComponentePuestoSangrado(detalle.componente ?? detalle.fragmentacion?.componente),
        donador: detalle.donador ?? detalle.fragmentacion?.donador ?? '',
        volumen:
            detalle.volumen === null || detalle.volumen === undefined
                ? detalle.fragmentacion?.volumen === null || detalle.fragmentacion?.volumen === undefined
                    ? ''
                    : String(detalle.fragmentacion.volumen)
                : String(detalle.volumen),
        grupoSanguineo: detalle.grupoSanguineo ?? '',
        grupoRh: detalle.grupoRh ?? '',
        fechaCaducidad: detalle.fechaCaducidad ?? detalle.fragmentacion?.fechaCaducidad ?? '',
        fechaExtraccion: detalle.fechaExtraccion ?? detalle.fragmentacion?.fechaExtraccion ?? '',
        fechaRegistro: detalle.fechaRegistro ?? '',
        temperatura:
            detalle.temperatura === null || detalle.temperatura === undefined
                ? ''
                : String(detalle.temperatura),
    })),
});
