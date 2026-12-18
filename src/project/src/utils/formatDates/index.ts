import { format, parseISO } from 'date-fns';

export const formatDate = (date: string | Date): string =>
    date ? format(new Date(date), 'dd/MM/yyyy') : '';

export const formatDateTime = (date?: string | Date | null): string => {
    if (!date) return '';
    if (typeof date === 'string' && /^\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}$/.test(date)) {
        return date;
    }

    const value =
        typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)
            ? parseISO(date)
            : new Date(date);

    if (Number.isNaN(value.getTime())) return typeof date === 'string' ? date : '';

    return format(value, 'dd/MM/yyyy HH:mm');
};

export const formatDateOnly = (date: string): string =>
    formatDateTime(date.split('T')[0]).replace(/ 00:00$/, '');

export const formatDateTimeDdMmYyyySecondsAmPm = (date: string | Date): string => {
    if (!date) return '';
    const value = new Date(date);
    if (Number.isNaN(value.getTime())) return String(date);
    const parts = new Intl.DateTimeFormat('es-MX', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
    }).formatToParts(value);
    const get = (type: Intl.DateTimeFormatPartTypes) =>
        parts.find((part) => part.type === type)?.value ?? '';

    const dayPeriod = get('dayPeriod').replaceAll('.', '').toLowerCase();
    const formattedDayPeriod = dayPeriod === 'am' ? 'a.m.' : 'p.m.';

    return `${get('day')}/${get('month')}/${get('year')} ${get('hour')}:${get('minute')}:${get('second')} ${formattedDayPeriod}`;
};
