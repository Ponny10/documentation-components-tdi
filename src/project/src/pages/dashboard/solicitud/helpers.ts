import type { _Option } from 'models/components/select';
import type { _SolicitudRow, _SolicitudTransfusionUnit } from 'models/dashboard/solicitud';
import { formatDateTimeDdMmYyyySecondsAmPm } from 'src/utils/formatDates';

const normalizeText = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

export const formatValue = (value?: string | null) => value ?? '';

export const formatDateTime = (value?: string | null) =>
    value ? formatDateTimeDdMmYyyySecondsAmPm(value) : '';

export const toOptions = (catalog?: _CatalogEntry | null): _Option[] =>
    catalog?.data.map(({ descripcion, id }) => ({ label: descripcion, value: id })) ?? [];

export const itemCatalogToOptions = (items: _ItemCatalog[]): _Option[] =>
    items.map(({ descripcion, id }) => ({ label: descripcion, value: id }));

export const isSolicitudCancelada = (estatus?: string | null) =>
    normalizeText(estatus).includes('cancel');

export const isSolicitudTransfundida = (estatus?: string | null) => {
    const value = normalizeText(estatus);
    return (
        value.includes('transfusion registrada') ||
        value.includes('efectos adversos') ||
        value.includes('transfund')
    );
};

export const getMotivoCancelacion = (solicitud?: _SolicitudRow | null) => {
    const motivo = solicitud?.motivoCancelacion?.trim();
    if (motivo) return motivo;
    const comentarios = solicitud?.comentarios?.trim();
    return comentarios?.match(/Cancelaci[oó]n:\s*([^|]+)/i)?.[1]?.trim() ?? comentarios ?? '';
};

export const getSolicitudStatusClass = (estatus?: string | null) => {
    const value = normalizeText(estatus);
    if (
        value.includes('cancel') ||
        value.includes('rechaz') ||
        value.includes('efectos adversos')
    ) {
        return 'text-red-600';
    }
    if (value.includes('validado') || value.includes('transfusion registrada')) {
        return 'text-green-600';
    }
    return 'text-black';
};

export const getSolicitudStatusBadgeClass = (estatus?: string | null) => {
    const color = getSolicitudStatusClass(estatus);
    if (color === 'text-red-600') return 'bg-red-100 text-red-700 border-red-200';
    if (color === 'text-green-600') return 'bg-green-100 text-green-700 border-green-200';
    return 'bg-gray-100 text-black border-gray-200';
};

export const getTransfusionUnitKey = (unit: _SolicitudTransfusionUnit) =>
    unit.unidadKey || (unit.alicuotaId ? `A-${unit.alicuotaId}` : `F-${unit.fragmentacionId}`);

const normalizeAbo = (value?: string | null) => {
    const normalized = normalizeText(value).toUpperCase().replace(/\s/g, '');
    if (normalized.startsWith('AB')) return 'AB';
    if (normalized.startsWith('A')) return 'A';
    if (normalized.startsWith('B')) return 'B';
    return normalized.startsWith('O') ? 'O' : '';
};

const normalizeRh = (value?: string | null) => {
    const normalized = normalizeText(value).toUpperCase().replace(/\s/g, '');
    if (normalized.includes('-') || normalized.includes('NEG') || normalized === 'EN') return '-';
    if (normalized.includes('+') || normalized.includes('POS') || normalized === 'EP') return '+';
    return '';
};

const aboCompatibility: Record<string, string[]> = {
    O: ['O'],
    A: ['A', 'O'],
    B: ['B', 'O'],
    AB: ['AB', 'A', 'B', 'O'],
};

export const isBloodTypeCompatible = (donador?: string | null, receptor?: string | null) => {
    const donorAbo = normalizeAbo(donador);
    const receptorAbo = normalizeAbo(receptor);
    const donorRh = normalizeRh(donador);
    const receptorRh = normalizeRh(receptor);
    return Boolean(
        aboCompatibility[receptorAbo]?.includes(donorAbo) &&
            donorRh &&
            receptorRh &&
            (donorRh === '-' || receptorRh === '+'),
    );
};
