import { TipoOrden } from 'src/utils/constants'; // ajusta la ruta a donde esté tu const

export type _TipoOrdenStyle = {
    label: string;
    badge: string;
    border: string;
    background: string;
};

export const tipoOrdenStyles: Record<TipoOrden, _TipoOrdenStyle> = {
    [TipoOrden.PACIENTE]: {
        label: 'Paciente',
        badge: 'bg-base-100 text-base-800',
        border: 'border-l-base-700',
        background: 'bg-base-50',
    },
    [TipoOrden.BOLSA]: {
        label: 'Bolsa',
        badge: 'bg-violet-100 text-violet-800',
        border: 'border-l-violet-500',
        background: 'bg-violet-50',
    },
    [TipoOrden.INGRESO]: {
        label: 'Ingreso',
        badge: 'bg-pink-100 text-pink-800',
        border: 'border-l-pink-500',
        background: 'bg-pink-50',
    },
    [TipoOrden.PUESTO_SANGRADO]: {
        label: 'Puesto de sangrado',
        badge: 'bg-gray-100 text-gray-800',
        border: 'border-l-gray-500',
        background: 'bg-gray-50',
    },
};

export const defaultTipoOrdenStyle: _TipoOrdenStyle = {
    label: 'Otro',
    badge: 'bg-base-200 text-base-700',
    border: 'border-l-base-300',
    background: 'bg-base-50',
};

export const getTipoOrdenStyle = (tipoOrdenId: number): _TipoOrdenStyle =>
    tipoOrdenStyles[tipoOrdenId as TipoOrden] ?? defaultTipoOrdenStyle;
