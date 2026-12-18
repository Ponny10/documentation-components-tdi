const normalizePersonValue = (value?: string | null) =>
    (value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/Ñ/g, 'X')
        .replace(/ñ/g, 'X')
        .toUpperCase()
        .replace(/[^A-Z\s]/g, ' ')
        .trim();

const getFirstLetter = (value?: string | null) => normalizePersonValue(value).charAt(0) || 'X';

const getFirstInternalVowel = (value?: string | null) =>
    normalizePersonValue(value).slice(1).match(/[AEIOU]/)?.[0] ?? 'X';

const getFirstInternalConsonant = (value?: string | null) =>
    normalizePersonValue(value).slice(1).match(/[BCDFGHJKLMNPQRSTVWXYZ]/)?.[0] ?? 'X';

const getCurpSexo = (sexo?: string | null) => {
    const normalized = normalizePersonValue(sexo);

    if (normalized.includes('FEMENINO') || normalized.includes('MUJER')) return 'M';
    if (normalized.includes('MASCULINO') || normalized.includes('HOMBRE')) return 'H';

    return 'X';
};

const toDate = (value?: Date | string | null) => {
    if (!value) return null;

    const date = value instanceof Date ? value : new Date(value);

    return Number.isNaN(date.getTime()) ? null : date;
};

export const calculateAge = (value?: Date | string | null) => {
    const birthDate = toDate(value);

    if (!birthDate) return '';

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age -= 1;
    }

    return age >= 0 ? String(age) : '';
};

export const generateCurp = ({
    nombre,
    apPaterno,
    apMaterno,
    fechaNacimiento,
    sexo,
}: {
    nombre?: string | null;
    apPaterno?: string | null;
    apMaterno?: string | null;
    fechaNacimiento?: Date | string | null;
    sexo?: string | null;
}) => {
    if (!nombre?.trim() && !apPaterno?.trim() && !apMaterno?.trim() && !fechaNacimiento) return '';

    const date = toDate(fechaNacimiento);
    const fecha = date
        ? `${String(date.getFullYear()).slice(-2)}${String(date.getMonth() + 1).padStart(2, '0')}${String(
              date.getDate(),
          ).padStart(2, '0')}`
        : 'XXXXXX';

    return `${getFirstLetter(apPaterno)}${getFirstInternalVowel(apPaterno)}${getFirstLetter(
        apMaterno,
    )}${getFirstLetter(nombre)}${fecha}${getCurpSexo(sexo)}XX${getFirstInternalConsonant(
        apPaterno,
    )}${getFirstInternalConsonant(apMaterno)}${getFirstInternalConsonant(nombre)}00`;
};
