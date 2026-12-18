const HEX_REGEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

export const normalizeHex = (value: unknown): string | null => {
    if (typeof value !== 'string') return null;
    const hex = value.trim();
    if (!HEX_REGEX.test(hex)) return null;
    return hex.startsWith('#') ? hex : `#${hex}`;
};

export const getContrastTextColor = (hex: string): string => {
    let h = hex.slice(1);
    if (h.length === 3) {
        h = h
            .split('')
            .map((c) => c + c)
            .join('');
    }
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.6 ? '#000000' : '#ffffff';
};
