// src/utils/formatFixedPoint.ts
const formatFixedPoint = (raw: string, decimals: number, isDeleting: boolean): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits === '') return '';

    const sinCeros = digits.replace(/^0+/, '');
    // Al borrar hasta quedar solo ceros, vacía el campo en vez de dejar "0.00" fijo
    if (sinCeros === '' && isDeleting) return '';

    if (decimals === 0) return sinCeros || '0';

    const padded = sinCeros.padStart(decimals + 1, '0');
    return `${padded.slice(0, -decimals)}.${padded.slice(-decimals)}`;
};

export default formatFixedPoint;
